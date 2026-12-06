import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Начинаем наполнение базы данных kaligo_db...');

  // 1. Очищаем старые данные при повторном запуске
  await prisma.artistSchedule.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.costume.deleteMany();
  await prisma.show.deleteMany();
  await prisma.user.deleteMany();

  // 2. Создаем 3 тестовых пользователей с разными ролями (пароль у всех: 123456)
  const passwordHash = await bcrypt.hash('123456', 10);

  const clientUser = await prisma.user.create({
    data: {
      email: 'client@kaligo.ru',
      passwordHash,
      fullName: 'Алина Бикбаева (Заказчик)',
      phone: '+7 (922) 941-27-20',
      role: 'CLIENT',
    },
  });

  const artistUser = await prisma.user.create({
    data: {
      email: 'artist@kaligo.ru',
      passwordHash,
      fullName: 'Софья Вдовина (Артист)',
      phone: '+7 (922) 999-94-40',
      role: 'ARTIST',
    },
  });

  await prisma.user.create({
    data: {
      email: 'admin@kaligo.ru',
      passwordHash,
      fullName: 'Татьяна Бикбаева (Админ)',
      phone: '+7 (987) 174-98-69',
      role: 'ADMIN',
    },
  });

  // 3. Репертуар шоу-программ 
  const showsData = [
    {
      numberCode: '01',
      title: 'БРОДВЕЙ',
      subtitle: 'Эффектные костюмы с белыми веерами',
      description:
        'Шуточный номер с театральными элементами. Сочетание хореографии, хорошей музыки, блеска страз и огромных белых вееров из перьев. Подойдет под любой формат мероприятия — от свадьбы до корпоратива.',
      eventTag: 'Свадьба / Корпоратив',
      venue: 'Любая площадка (сцена от 4×3 м)',
      dancersRange: 'от 2 до 6 артисток',
      duration: '03:40 мин',
      price: 24000,
      image: 'https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg',
      category: 'stage',
    },
    {
      numberCode: '02',
      title: 'ПРИДВОРНЫЙ БАЛ',
      subtitle: 'Эпоха дворцовых балов и королевский шик',
      description:
        'История о роскоши, грации и элегантности, которая перенесет вас в эпоху дворцовых балов и придворных интриг. Королевский шик на ваше мероприятие!',
      eventTag: 'Гала-ужин / Прием',
      venue: 'Банкетные залы, отели',
      dancersRange: 'от 3 до 6 артисток',
      duration: '03:20 мин',
      price: 25000,
      image: 'https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-34-55.jpg',
      category: 'stage',
    },
    {
      numberCode: '03',
      title: 'ДИСКО',
      subtitle: 'Стиль, шик, блеск и атмосфера ретро-вечеринки',
      description:
        'Стиль. Шик. Блеск. Свобода. Праздник... Яркий зажигательный номер в стиле диско (несколько вариантов костюмов на выбор).',
      eventTag: 'Вечеринка / Юбилей',
      venue: 'Рестораны, клубные сцены',
      dancersRange: 'от 2 до 6 артисток',
      duration: '03:15 мин',
      price: 21000,
      image: 'https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20143656.png',
      category: 'stage',
    },
    {
      numberCode: '04',
      title: 'СНЕЖИНКИ',
      subtitle: 'Новогодний номер под хиты из фильмов Гайдая',
      description:
        'Праздничный новогодний номер в голубых кокошниках и пушистых костюмах под любимые песни из кинофильмов Леонида Гайдая.',
      eventTag: 'Новый год',
      venue: 'Корпоративные площадки',
      dancersRange: 'от 2 до 5 артисток',
      duration: '03:30 мин',
      price: 24000,
      image: 'https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-38-36.jpg',
      category: 'stage',
    },
    {
      numberCode: '05',
      title: 'БРАЗИЛИЯ',
      subtitle: 'Карнавал в Рио-де-Жанейро на вашем празднике',
      description:
        'Настоящий бразильский карнавал, как в солнечном Рио-де-Жанейро, у вас на празднике! Красочное шоу с перьевыми рюкзаками и стразами.',
      eventTag: 'Карнавал / Шоу',
      venue: 'Любая сцена',
      dancersRange: 'от 2 до 6 артисток',
      duration: '03:50 мин',
      price: 26000,
      image: 'https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-40-27.jpg',
      category: 'stage',
    },
    {
      numberCode: '06',
      title: 'ФРАНЦУЗСКИЙ КАНКАН',
      subtitle: 'Зажигательная атмосфера Парижской богемы',
      description:
        'Зажигательный сюжетный и провокационный танец, ассоциирующийся с развлекательной и свободной атмосферой Парижской богемы! Доступен в красно-черном и сине-белом вариантах.',
      eventTag: 'Кабаре / Банкет',
      venue: 'Любая площадка',
      dancersRange: 'от 3 до 6 артисток',
      duration: '03:30 мин',
      price: 23000,
      image: 'https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-20-05.jpg',
      category: 'stage',
    },
    {
      numberCode: '07',
      title: 'ФЛАМЕНКО',
      subtitle: 'Испанский эмоциональный и жгучий танец',
      description:
        'Испанский эмоциональный, экспрессивный и жгучий танец с пышными черно-алыми юбками и выразительной пластикой.',
      eventTag: 'Тематический вечер',
      venue: 'Сцена от 4×3 м',
      dancersRange: 'от 2 до 4 артисток',
      duration: '03:10 мин',
      price: 21000,
      image: 'https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-41-41.jpg',
      category: 'stage',
    },
    {
      numberCode: '08',
      title: 'КАЗАН ЙӨРӘГЕ',
      subtitle: 'Татарский лирический танец «Сердце Казани»',
      description:
        'Через данную постановку передаем любовь к татарской культуре и традициям. Костюмы в лазурно-белых тонах передают образ мечети Кул Шариф — сердца Казани.',
      eventTag: 'Национальный / Никах',
      venue: 'Банкетные залы, официальные приемы',
      dancersRange: 'от 3 до 5 артисток',
      duration: '03:45 мин',
      price: 24000,
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '09',
      title: 'ТАТАРСКИЙ ПЛЯСОВОЙ',
      subtitle: 'Заводная хореография веселых подружек',
      description:
        'История веселых деревенских подружек. Яркие национальные костюмы с вышивкой, заводная музыка и зажигательная хореография, под которую гости пустятся в пляс.',
      eventTag: 'Национальный праздник',
      venue: 'Любая площадка',
      dancersRange: 'от 3 до 6 артисток',
      duration: '03:15 мин',
      price: 22000,
      image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '10',
      title: 'БЕЛЫЕ ЛЕБЕДИ',
      subtitle: 'Нежный номер с большими крыльями для свадьбы',
      description:
        'Возможен с балериной, в сопровождении скрипки, как самостоятельный номер или в формате подтанцовки молодоженам под любое музыкальное сопровождение.',
      eventTag: 'Первый танец / Свадьба',
      venue: 'Свадебные залы',
      dancersRange: 'от 2 до 5 артисток',
      duration: '04:00 мин',
      price: 27000,
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '11',
      title: 'ПОЛИЦИЯ КРАСОТЫ',
      subtitle: 'Смелое шоу с тростями или барабанами',
      description:
        'Смелое и дерзкое шоу для веселых компаний (возможно исполнение с барабанами). Отлично подходит для поздравления мужчин и 23 февраля.',
      eventTag: '23 февраля / Корпоратив',
      venue: 'Клубы, рестораны',
      dancersRange: 'от 2 до 5 артисток',
      duration: '03:20 мин',
      price: 23000,
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '12',
      title: 'КАЛИГО (СВЕТОВЫЕ КРЫЛЬЯ)',
      subtitle: 'Фирменный номер со светодиодными крыльями',
      description:
        'Таинственный и чарующий фирменный номер. Шоу со световыми крыльями и восточными мотивами — словно светлячки в темноте закружат вас в танце.',
      eventTag: 'Световое шоу',
      venue: 'Залы с возможностью затемнения',
      dancersRange: 'от 2 до 4 артисток',
      duration: '03:35 мин',
      price: 25000,
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '13',
      title: 'СТИЛЯГИ',
      subtitle: 'Драйвовый рок-н-ролл, буги-вуги и твист 50–60-х',
      description:
        'Подвижный танец в характерных стилю платьях в горошек 50–60-х годов. Хореография с элементами буги-вуги, джайва, твиста и рок-н-ролла.',
      eventTag: 'Ретро / Выпускной',
      venue: 'Любая площадка',
      dancersRange: 'от 3 до 6 артисток',
      duration: '03:15 мин',
      price: 20000,
      image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '14',
      title: 'BLACK RABBITS',
      subtitle: 'Эффектный номер в черных масках и стразах',
      description:
        'Осторожно! На наших зайчиков можно засмотреться и забыть обо всем на свете... Такой танец станет отличным подарком для мужской компании.',
      eventTag: 'Мальчишник / Клуб',
      venue: 'Клубы, лаунж-зоны',
      dancersRange: 'от 3 до 5 артисток',
      duration: '03:10 мин',
      price: 24000,
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '15',
      title: '90-Е',
      subtitle: 'Неоновый драйв первых дискотек',
      description:
        'Шоу «девяностых» — повод вернуться в прошлое, вспомнить моду тех лет, неоновые лосины и любимые танцевальные хиты.',
      eventTag: 'Дискотека 90-х',
      venue: 'Любая площадка',
      dancersRange: 'от 2 до 5 артисток',
      duration: '03:20 мин',
      price: 20000,
      image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '16',
      title: 'ЛЕГЕНДА КИТАЙСКОГО ДРАКОНА',
      subtitle: 'Огненный танец с длинными шелковыми веерами',
      description:
        'Дракон — символ силы, могущества и удачи. Эффектный выход в черных плащах с золотым драконом и огненный танец с веерами-вейлами.',
      eventTag: 'Восточный / Шоу-открытие',
      venue: 'Сцена от 5×4 м',
      dancersRange: 'от 3 до 5 артисток',
      duration: '03:45 мин',
      price: 24000,
      image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '17',
      title: 'СТРОИТЕЛИ',
      subtitle: 'Тематический номер для корпоративов и Дня строителя',
      description:
        'Яркий тематический номер в касках, комбинезонах и золотых сапогах с реквизитом — хит профессиональных праздников и корпоративов.',
      eventTag: 'День строителя / Проф. праздник',
      venue: 'Любая площадка',
      dancersRange: 'от 2 до 6 артисток',
      duration: '03:15 мин',
      price: 22000,
      image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
    {
      numberCode: '18',
      title: 'ДИКИЙ ЗАПАД',
      subtitle: 'Сюжетный ковбойский вестерн-танец',
      description:
        'Сюжетный номер в стиле кантри с элементами сцен из экшен-вестернов. Окунитесь с головой в атмосферу ковбоев и Дикого Запада.',
      eventTag: 'Кантри / Вечеринка',
      venue: 'Любая площадка',
      dancersRange: 'от 3 до 5 артисток',
      duration: '03:25 мин',
      price: 21000,
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80',
      category: 'stage',
    },
  ];

  const createdShows = [];
  for (const s of showsData) {
    const created = await prisma.show.create({ data: s });
    createdShows.push(created);
  }

  // 4. Услуги и костюмы Welcome-зоны 
  const costumesData = [
    {
      title: 'Встреча гостей (национальные образы с чак-чаком)',
      theme: 'welcome',
      description:
        'Девушки приветствуют гостей, предлагают сделать фото, ориентируют по залу. Для иногородних гостей возможна торжественная встреча с чак-чаком (до 60 минут).',
      hourlyRate: 4500,
      availableCount: 6,
      imageUrl: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Встреча гостей (Гэтсби / Перьевые веера)',
      theme: 'welcome',
      description:
        'Эффектная встреча гостей на фотозоне в кутюрных платьях со стразами и белыми перьевыми веерами.',
      hourlyRate: 5000,
      availableCount: 6,
      imageUrl: 'https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg',
    },
    {
      title: 'Интерактив / Танцевальный флешмоб с гостями',
      theme: 'interactive',
      description:
        'Артисты приглашают гостей, показывают простые движения в выбранном стиле (русский, татарский, диско, 90-е, рок-н-ролл) и раскачивают зал.',
      hourlyRate: 8000,
      availableCount: 6,
      imageUrl: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Подтанцовка на танец молодоженов или вокальный номер',
      theme: 'backup_dance',
      description:
        'Артистки с белыми крыльями или шелковыми вейлами украсят первый танец молодых или выступление артиста.',
      hourlyRate: 9000,
      availableCount: 4,
      imageUrl: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Анимация и модели на бренд-презентации',
      theme: 'animation',
      description:
        'Костюмированные модели работают на выставках, презентациях и спортивных событиях, общаются с гостями и фотографируются.',
      hourlyRate: 4000,
      availableCount: 6,
      imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const createdCostumes = [];
  for (const c of costumesData) {
    const created = await prisma.costume.create({ data: c });
    createdCostumes.push(created);
  }

  // 5. Тестовый подтвержденный заказ + график для танцора
  const order1 = await prisma.order.create({
    data: {
      orderNumber: 'KAL-104',
      clientId: clientUser.id,
      eventDate: new Date('2026-12-15T19:00:00Z'),
      venueName: 'Отель Сафар (Зал Бальный)',
      distanceKm: 0,
      totalAmount: 47000,
      status: 'CONFIRMED',
      items: {
        create: [
          {
            itemType: 'show',
            showId: createdShows[0].id,
            dancersCount: 4,
            hoursCount: 1,
            subtotal: 24000,
          },
          {
            itemType: 'show',
            showId: createdShows[5].id,
            dancersCount: 4,
            hoursCount: 1,
            subtotal: 23000,
          },
        ],
      },
    },
  });

  await prisma.artistSchedule.createMany({
    data: [
      {
        scheduleType: 'event',
        title: 'Выступление: Бродвей + Французский канкан',
        venue: 'Отель Сафар (Зал Бальный)',
        eventDate: new Date('2026-12-15T18:30:00Z'),
        callTime: '18:30',
        stageTime: '20:00',
        assignedCostume: 'Белые веера (Бродвей) + Канкан красно-черный',
        orderId: order1.id,
        artistId: artistUser.id,
      },
      {
        scheduleType: 'rehearsal',
        title: 'Сводная репетиция новогодней программы',
        venue: 'Репетиционный зал (ул. Пушкина, 46)',
        eventDate: new Date('2026-12-10T19:00:00Z'),
        callTime: '18:45',
        stageTime: '19:00–21:00',
        assignedCostume: 'Репетиционная форма, танцевальные туфли',
        artistId: artistUser.id,
      },
    ],
  });

  // 6. Начальные отзывы
  await prisma.review.createMany({
    data: [
      {
        author: 'Алина Сафина, свадебный организатор',
        eventTitle: 'Свадьба в Отеле «Сафар»',
        rating: 5,
        text: 'Заказывали «Белых лебедей» на первый танец и встречу гостей с чак-чаком. Костюмы выглядят как с подиума, гости не отходили от фотозоны весь вечер!',
        userId: clientUser.id,
      },
      {
        author: 'Тимур Гайнуллин, ивент-агентство «Арт-Казань»',
        eventTitle: 'Корпоратив ко Дню строителя (Татнефть)',
        rating: 5,
        text: 'Номер «Строители» попал точно в тематику вечера. Артисты приехали за полтора часа до выхода, четко отработали по таймингу без единой накладки.',
      },
      {
        author: 'Екатерина и Марсель',
        eventTitle: 'Юбилей в ресторане «Панорама»',
        rating: 5,
        text: 'Очень удобно, что сразу на сайте в калькуляторе рассчитали точную смету с учетом выезда и количества танцоров. Оплатили на площадке после выступления.',
      },
    ],
  });

  console.log('База данных kaligo_db успешно наполнена!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });