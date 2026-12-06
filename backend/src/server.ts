import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "kaligo_super_secret_key_2026";

app.use(cors());
app.use(express.json());

app.get("/api/shows", async (_req, res) => {
  try {
    const shows = await prisma.show.findMany({
      orderBy: { numberCode: "asc" },
    });
    res.json(shows);
  } catch {
    res.status(500).json({ error: "Ошибка получения списка номеров" });
  }
});

app.get("/api/shows/:id", async (req, res) => {
  try {
    const show = await prisma.show.findUnique({ where: { id: req.params.id } });
    if (!show) return res.status(404).json({ error: "Номер не найден" });
    res.json(show);
  } catch {
    res.status(500).json({ error: "Ошибка загрузки номера" });
  }
});

app.post("/api/shows", async (req, res) => {
  try {
    const {
      title,
      subtitle,
      description,
      eventTag,
      dancersRange,
      duration,
      price,
      image,
      videoUrl,
      category,
    } = req.body;
    const count = await prisma.show.count();
    const numberCode = String(count + 1).padStart(2, "0");

    const created = await prisma.show.create({
      data: {
        numberCode,
        title,
        subtitle: subtitle || "Авторская постановка шоу-балета Калиго",
        description:
          description || "Яркий танцевальный номер с дизайнерскими костюмами.",
        eventTag: eventTag || "Шоу-программа",
        dancersRange: dancersRange || "от 2 до 6 артисток",
        duration: duration || "03:30 мин",
        price: Number(price),
        image:
          image ||
          "https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg",
        videoUrl: videoUrl || null,
        category: category || "stage",
      },
    });
    res.status(201).json(created);
  } catch {
    res.status(500).json({ error: "Ошибка при добавлении номера" });
  }
});

app.put("/api/shows/:id", async (req, res) => {
  try {
    const {
      title,
      subtitle,
      description,
      dancersRange,
      duration,
      price,
      image,
      videoUrl,
    } = req.body;
    const updated = await prisma.show.update({
      where: { id: req.params.id },
      data: {
        title,
        subtitle,
        description,
        dancersRange,
        duration,
        price: Number(price),
        image,
        videoUrl: videoUrl || null,
      },
    });
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Ошибка при обновлении номера" });
  }
});

app.delete("/api/shows/:id", async (req, res) => {
  try {
    await prisma.orderItem.deleteMany({ where: { showId: req.params.id } });
    await prisma.show.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Ошибка при удалении номера" });
  }
});

app.get("/api/costumes", async (_req, res) => {
  try {
    const costumes = await prisma.costume.findMany();
    res.json(costumes);
  } catch {
    res.status(500).json({ error: "Ошибка получения welcome-зон" });
  }
});

app.post("/api/costumes", async (req, res) => {
  try {
    const { title, theme, description, hourlyRate, availableCount, imageUrl } =
      req.body;
    const created = await prisma.costume.create({
      data: {
        title,
        theme: theme || "welcome",
        description:
          description || "Встреча гостей и фотозона в дизайнерских костюмах.",
        hourlyRate: Number(hourlyRate),
        availableCount: Number(availableCount) || 6,
        imageUrl:
          imageUrl ||
          "https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg",
      },
    });
    res.status(201).json(created);
  } catch {
    res.status(500).json({ error: "Ошибка добавления welcome-зоны" });
  }
});

app.put("/api/costumes/:id", async (req, res) => {
  try {
    const { title, theme, description, hourlyRate, imageUrl } = req.body;
    const updated = await prisma.costume.update({
      where: { id: req.params.id },
      data: {
        title,
        theme,
        description,
        hourlyRate: Number(hourlyRate),
        imageUrl,
      },
    });
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Ошибка обновления welcome-зоны" });
  }
});

app.delete("/api/costumes/:id", async (req, res) => {
  try {
    await prisma.orderItem.deleteMany({ where: { costumeId: req.params.id } });
    await prisma.costume.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Ошибка удаления welcome-зоны" });
  }
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, password, fullName, phone } = req.body;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return res
        .status(400)
        .json({ error: "Пользователь с таким email уже существует" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName,
        phone: phone || "+7 (900) 000-00-00",
        role: "CLIENT",
      },
    });

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch {
    res.status(500).json({ error: "Ошибка регистрации" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
      return res.status(401).json({ error: "Неверный email или пароль" });

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid)
      return res.status(401).json({ error: "Неверный email или пароль" });

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
    });
    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch {
    res.status(500).json({ error: "Ошибка входа в систему" });
  }
});

app.get("/api/users/artists", async (_req, res) => {
  try {
    const artists = await prisma.user.findMany({
      where: { role: "ARTIST" },
      select: { id: true, email: true, fullName: true, phone: true },
    });
    res.json(artists);
  } catch {
    res.status(500).json({ error: "Ошибка загрузки списка артистов" });
  }
});

app.post("/api/users/artist", async (req, res) => {
  try {
    const { email, password, fullName, phone } = req.body;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return res.status(400).json({ error: "Этот email уже занят" });

    const passwordHash = await bcrypt.hash(password || "123456", 10);
    const artist = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName,
        phone: phone || "+7 (900) 000-00-00",
        role: "ARTIST",
      },
    });
    res
      .status(201)
      .json({
        id: artist.id,
        email: artist.email,
        fullName: artist.fullName,
        phone: artist.phone,
      });
  } catch {
    res.status(500).json({ error: "Ошибка создания аккаунта артиста" });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    const clientId = req.query.clientId as string | undefined;
    const orders = await prisma.order.findMany({
      where: clientId ? { clientId } : undefined,
      include: {
        client: { select: { fullName: true, phone: true, email: true } },
        items: { include: { show: true, costume: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(orders);
  } catch {
    res.status(500).json({ error: "Ошибка загрузки заказов" });
  }
});

app.post("/api/orders", async (req, res) => {
  try {
    const { clientId, eventDate, venueName, distanceKm, totalAmount, items } =
      req.body;

    if (!clientId) {
      return res
        .status(401)
        .json({
          error:
            "Для оформления бронирования необходимо войти в аккаунт клиента",
        });
    }

    const client = await prisma.user.findUnique({ where: { id: clientId } });
    if (!client || client.role !== "CLIENT") {
      return res
        .status(403)
        .json({
          error: "Оформлять заказы могут только зарегистрированные клиенты",
        });
    }

    const orderNumber = `KAL-${Math.floor(106 + Math.random() * 890)}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        clientId: client.id,
        eventDate: eventDate ? new Date(eventDate) : new Date(),
        venueName: venueName || "Площадка в г. Казань",
        distanceKm: Number(distanceKm) || 0,
        totalAmount: Number(totalAmount) || 0,
        status: "NEW",
        items: {
          create: (items || []).map((item: any) => ({
            itemType: item.itemType || "show",
            showId: item.showId || null,
            costumeId: item.costumeId || null,
            dancersCount: Number(item.dancersCount) || 3,
            hoursCount: Number(item.hoursCount) || 1,
            subtotal: Number(item.subtotal) || 0,
          })),
        },
      },
    });

    res.status(201).json({ success: true, orderId: order.orderNumber, order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка при создании бронирования" });
  }
});

app.patch("/api/orders/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await prisma.order.update({
      where: { id: req.params.id },
      data: { status },
      include: { items: { include: { show: true, costume: true } } },
    });

    if (status === "CONFIRMED") {
      const existingSchedule = await prisma.artistSchedule.findFirst({
        where: { orderId: updated.id },
      });
      if (!existingSchedule) {
        const firstArtist = await prisma.user.findFirst({
          where: { role: "ARTIST" },
        });
        if (firstArtist) {
          const programTitles = updated.items
            .map((i) => i.show?.title || i.costume?.title)
            .filter(Boolean)
            .join(", ");

          await prisma.artistSchedule.create({
            data: {
              scheduleType: "event",
              title: `Выступление (${updated.orderNumber}): ${programTitles || "Шоу-программа"}`,
              venue: updated.venueName,
              eventDate: updated.eventDate,
              callTime: "18:00",
              stageTime: "19:30",
              assignedCostume: programTitles || "По смете заказа",
              orderId: updated.id,
              artistId: firstArtist.id,
            },
          });
        }
      }
    }

    res.json(updated);
  } catch {
    res.status(500).json({ error: "Ошибка обновления статуса заказа" });
  }
});

app.delete("/api/orders/:id", async (req, res) => {
  try {
    await prisma.artistSchedule.deleteMany({
      where: { orderId: req.params.id },
    });
    await prisma.order.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Ошибка при удалении заказа" });
  }
});

app.get("/api/schedules", async (req, res) => {
  try {
    const artistId = req.query.artistId as string | undefined;
    const schedules = await prisma.artistSchedule.findMany({
      where: artistId ? { artistId } : undefined,
      include: { artist: { select: { fullName: true } } },
      orderBy: { eventDate: "asc" },
    });
    res.json(schedules);
  } catch {
    res.status(500).json({ error: "Ошибка загрузки расписания" });
  }
});

app.post("/api/schedules", async (req, res) => {
  try {
    const {
      scheduleType,
      title,
      venue,
      eventDate,
      callTime,
      stageTime,
      assignedCostume,
      artistIds,
    } = req.body;
    if (!artistIds || artistIds.length === 0) {
      return res.status(400).json({ error: "Выберите хотя бы одного артиста" });
    }

    const created = await Promise.all(
      artistIds.map((artistId: string) =>
        prisma.artistSchedule.create({
          data: {
            scheduleType: scheduleType || "rehearsal",
            title,
            venue,
            eventDate: new Date(eventDate),
            callTime: callTime || "18:30",
            stageTime: stageTime || "19:00",
            assignedCostume: assignedCostume || "По программе",
            artistId,
          },
        }),
      ),
    );
    res.status(201).json(created);
  } catch {
    res.status(500).json({ error: "Ошибка назначения расписания" });
  }
});

app.get("/api/reviews", async (_req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(reviews);
  } catch {
    res.status(500).json({ error: "Ошибка загрузки отзывов" });
  }
});

app.post("/api/reviews", async (req, res) => {
  try {
    const { author, eventTitle, rating, text } = req.body;
    const created = await prisma.review.create({
      data: {
        author: author || "Заказчик мероприятия",
        eventTitle: eventTitle || "Мероприятие с шоу-балетом Калиго",
        rating: Number(rating) || 5,
        text,
      },
    });
    res.status(201).json(created);
  } catch {
    res.status(500).json({ error: "Ошибка сохранения отзыва" });
  }
});

app.delete("/api/reviews/:id", async (req, res) => {
  try {
    await prisma.review.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Ошибка удаления отзыва" });
  }
});

app.get("/api/callbacks", async (_req, res) => {
  const list = await prisma.callbackRequest.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(list);
});

app.post("/api/callbacks", async (req, res) => {
  const { name, phone, message } = req.body;
  const created = await prisma.callbackRequest.create({
    data: { name, phone, message: message || "Запрос обратного звонка" },
  });
  res.status(201).json(created);
});

app.listen(PORT, () => {
  console.log(`🚀 Сервер KALIGO Backend запущен на http://localhost:${PORT}`);
});
