--
-- PostgreSQL database dump
--

\restrict 3LDDuGXrQ0aLIyVyxwUgkzNurfbXcNNsmseSQIYsL23gcEzNJ5b8633sdKe4X28

-- Dumped from database version 16.10
-- Dumped by pg_dump version 16.10

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public."Review" DROP CONSTRAINT IF EXISTS "Review_userId_fkey";
ALTER TABLE IF EXISTS ONLY public."Order" DROP CONSTRAINT IF EXISTS "Order_clientId_fkey";
ALTER TABLE IF EXISTS ONLY public."OrderItem" DROP CONSTRAINT IF EXISTS "OrderItem_showId_fkey";
ALTER TABLE IF EXISTS ONLY public."OrderItem" DROP CONSTRAINT IF EXISTS "OrderItem_orderId_fkey";
ALTER TABLE IF EXISTS ONLY public."OrderItem" DROP CONSTRAINT IF EXISTS "OrderItem_costumeId_fkey";
ALTER TABLE IF EXISTS ONLY public."ArtistSchedule" DROP CONSTRAINT IF EXISTS "ArtistSchedule_orderId_fkey";
ALTER TABLE IF EXISTS ONLY public."ArtistSchedule" DROP CONSTRAINT IF EXISTS "ArtistSchedule_artistId_fkey";
DROP INDEX IF EXISTS public."User_email_key";
DROP INDEX IF EXISTS public."Order_orderNumber_key";
ALTER TABLE IF EXISTS ONLY public._prisma_migrations DROP CONSTRAINT IF EXISTS _prisma_migrations_pkey;
ALTER TABLE IF EXISTS ONLY public."User" DROP CONSTRAINT IF EXISTS "User_pkey";
ALTER TABLE IF EXISTS ONLY public."Show" DROP CONSTRAINT IF EXISTS "Show_pkey";
ALTER TABLE IF EXISTS ONLY public."Review" DROP CONSTRAINT IF EXISTS "Review_pkey";
ALTER TABLE IF EXISTS ONLY public."Order" DROP CONSTRAINT IF EXISTS "Order_pkey";
ALTER TABLE IF EXISTS ONLY public."OrderItem" DROP CONSTRAINT IF EXISTS "OrderItem_pkey";
ALTER TABLE IF EXISTS ONLY public."Costume" DROP CONSTRAINT IF EXISTS "Costume_pkey";
ALTER TABLE IF EXISTS ONLY public."CallbackRequest" DROP CONSTRAINT IF EXISTS "CallbackRequest_pkey";
ALTER TABLE IF EXISTS ONLY public."ArtistSchedule" DROP CONSTRAINT IF EXISTS "ArtistSchedule_pkey";
DROP TABLE IF EXISTS public._prisma_migrations;
DROP TABLE IF EXISTS public."User";
DROP TABLE IF EXISTS public."Show";
DROP TABLE IF EXISTS public."Review";
DROP TABLE IF EXISTS public."OrderItem";
DROP TABLE IF EXISTS public."Order";
DROP TABLE IF EXISTS public."Costume";
DROP TABLE IF EXISTS public."CallbackRequest";
DROP TABLE IF EXISTS public."ArtistSchedule";
DROP TYPE IF EXISTS public."Role";
DROP TYPE IF EXISTS public."OrderStatus";
--
-- Name: OrderStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."OrderStatus" AS ENUM (
    'NEW',
    'CONFIRMED',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public."OrderStatus" OWNER TO postgres;

--
-- Name: Role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."Role" AS ENUM (
    'CLIENT',
    'ARTIST',
    'ADMIN'
);


ALTER TYPE public."Role" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: ArtistSchedule; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ArtistSchedule" (
    id text NOT NULL,
    "scheduleType" text DEFAULT 'event'::text NOT NULL,
    title text NOT NULL,
    venue text NOT NULL,
    "eventDate" timestamp(3) without time zone NOT NULL,
    "callTime" text NOT NULL,
    "stageTime" text NOT NULL,
    "assignedCostume" text NOT NULL,
    "orderId" text,
    "artistId" text NOT NULL
);


ALTER TABLE public."ArtistSchedule" OWNER TO postgres;

--
-- Name: CallbackRequest; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."CallbackRequest" (
    id text NOT NULL,
    name text NOT NULL,
    phone text NOT NULL,
    message text NOT NULL,
    status text DEFAULT 'NEW'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."CallbackRequest" OWNER TO postgres;

--
-- Name: Costume; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Costume" (
    id text NOT NULL,
    title text NOT NULL,
    theme text NOT NULL,
    description text NOT NULL,
    "hourlyRate" integer NOT NULL,
    "availableCount" integer DEFAULT 6 NOT NULL,
    "imageUrl" text NOT NULL
);


ALTER TABLE public."Costume" OWNER TO postgres;

--
-- Name: Order; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Order" (
    id text NOT NULL,
    "orderNumber" text NOT NULL,
    "clientId" text NOT NULL,
    "eventDate" timestamp(3) without time zone NOT NULL,
    "venueName" text NOT NULL,
    "distanceKm" integer DEFAULT 0 NOT NULL,
    "totalAmount" integer NOT NULL,
    "paymentMethod" text DEFAULT 'on_site_contract'::text NOT NULL,
    status public."OrderStatus" DEFAULT 'NEW'::public."OrderStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Order" OWNER TO postgres;

--
-- Name: OrderItem; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."OrderItem" (
    id text NOT NULL,
    "orderId" text NOT NULL,
    "itemType" text NOT NULL,
    "showId" text,
    "costumeId" text,
    "dancersCount" integer DEFAULT 3 NOT NULL,
    "hoursCount" integer DEFAULT 1 NOT NULL,
    subtotal integer NOT NULL
);


ALTER TABLE public."OrderItem" OWNER TO postgres;

--
-- Name: Review; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Review" (
    id text NOT NULL,
    author text NOT NULL,
    "eventTitle" text NOT NULL,
    rating integer DEFAULT 5 NOT NULL,
    text text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "userId" text
);


ALTER TABLE public."Review" OWNER TO postgres;

--
-- Name: Show; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Show" (
    id text NOT NULL,
    "numberCode" text NOT NULL,
    title text NOT NULL,
    subtitle text NOT NULL,
    description text NOT NULL,
    "eventTag" text NOT NULL,
    venue text DEFAULT 'Любая площадка'::text NOT NULL,
    "dancersRange" text DEFAULT 'от 2 до 6 артисток'::text NOT NULL,
    duration text DEFAULT '03:30 мин'::text NOT NULL,
    price integer NOT NULL,
    image text NOT NULL,
    "videoUrl" text,
    category text DEFAULT 'stage'::text NOT NULL
);


ALTER TABLE public."Show" OWNER TO postgres;

--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id text NOT NULL,
    email text NOT NULL,
    "passwordHash" text NOT NULL,
    "fullName" text NOT NULL,
    phone text NOT NULL,
    role public."Role" DEFAULT 'CLIENT'::public."Role" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."User" OWNER TO postgres;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO postgres;

--
-- Data for Name: ArtistSchedule; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."ArtistSchedule" (id, "scheduleType", title, venue, "eventDate", "callTime", "stageTime", "assignedCostume", "orderId", "artistId") FROM stdin;
9ea5b4c6-abc3-48b1-8048-d827411330e4	rehearsal	Сводная репетиция новогодней программы	Репетиционный зал (ул. Пушкина, 46)	2026-12-10 19:00:00	18:45	19:00–21:00	Репетиционная форма, танцевальные туфли	\N	099c7f88-79a1-4234-9f78-a4d4b6644409
471447bd-e2ef-4b6b-b70e-6a2d6f8bcae3	event	Выступление (KAL-725): БРОДВЕЙ	Площадка в г. Казань	2026-12-25 00:00:00	18:00	19:30	БРОДВЕЙ	abeaf34a-cace-4098-bdcd-c7fef288cfdb	099c7f88-79a1-4234-9f78-a4d4b6644409
11808f46-5f98-480a-badd-672e5397248d	rehearsal	Прогон	Репетиционный зал (ул. Пушкина, 46)	2026-12-12 00:00:00	18:45	19:00–21:00	Репетиционная форма	\N	099c7f88-79a1-4234-9f78-a4d4b6644409
1bd53717-f74d-49af-b88b-1089f5e3540e	event	тест	Репетиционный зал (ул. Пушкина, 46)	2026-12-12 00:00:00	18:45	19:00–21:00	Репетиционная форма	\N	099c7f88-79a1-4234-9f78-a4d4b6644409
\.


--
-- Data for Name: CallbackRequest; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."CallbackRequest" (id, name, phone, message, status, "createdAt") FROM stdin;
537eaa6f-6977-4ece-bba8-5a4f397cd011	АЛина	+79229412720	Запрос обратного звонка со страницы контактов	NEW	2026-11-29 18:30:24.739
\.


--
-- Data for Name: Costume; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Costume" (id, title, theme, description, "hourlyRate", "availableCount", "imageUrl") FROM stdin;
d721baec-79b3-440d-8475-f297357f1b4b	Встреча гостей (Гэтсби / Перьевые веера)	welcome	Эффектная встреча гостей на фотозоне в кутюрных платьях со стразами и белыми перьевыми веерами.	5000	6	https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg
709aa00a-9235-4763-bf7a-4d4fa3e70c3d	Встреча гостей (национальные образы с чак-чаком)	welcome	Девушки приветствуют гостей, предлагают сделать фото, ориентируют по залу. Для иногородних гостей возможна торжественная встреча с чак-чаком (до 60 минут).	4500	6	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20203749.png
54389643-4c8a-4dc9-b0bd-c28901515ae0	Подтанцовка на танец молодоженов или вокальный номер	welcome	Артистки с белыми крыльями или шелковыми вейлами украсят первый танец молодых или выступление артиста.	9000	4	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20204100.png
344791ee-f9f7-43e1-a5b8-1ee61ad03d06	Интерактив / Танцевальный флешмоб с гостями	welcome	Артисты приглашают гостей, показывают простые движения в выбранном стиле (русский, татарский, диско, 90-е, рок-н-ролл) и раскачивают зал.	8000	6	https://storage.yandexcloud.net/kaligo/photo_2026-07-14_21-59-57.jpg
0e694ab7-c67f-4f36-a0ad-0e8077b55b75	Анимация и модели на бренд-презентации	welcome	Костюмированные модели работают на выставках, презентациях и спортивных событиях, общаются с гостями и фотографируются.	4000	6	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20211240.png
\.


--
-- Data for Name: Order; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Order" (id, "orderNumber", "clientId", "eventDate", "venueName", "distanceKm", "totalAmount", "paymentMethod", status, "createdAt") FROM stdin;
abeaf34a-cace-4098-bdcd-c7fef288cfdb	KAL-725	b879a014-ad75-4f66-840c-cbf16e50ea2e	2026-12-25 00:00:00	Площадка в г. Казань	0	24000	on_site_contract	CONFIRMED	2026-11-29 11:46:28.052
\.


--
-- Data for Name: OrderItem; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."OrderItem" (id, "orderId", "itemType", "showId", "costumeId", "dancersCount", "hoursCount", subtotal) FROM stdin;
01b8412d-da5a-4ff7-863f-fb071ceb1234	abeaf34a-cace-4098-bdcd-c7fef288cfdb	show	c395cba9-c887-48a8-b154-ce3473e01e15	\N	3	1	24000
\.


--
-- Data for Name: Review; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Review" (id, author, "eventTitle", rating, text, "createdAt", "userId") FROM stdin;
70a0d26e-d140-40ef-aaeb-29b468e74bd8	Алина Сафина, свадебный организатор	Свадьба в Отеле «Сафар»	5	Заказывали «Белых лебедей» на первый танец и встречу гостей с чак-чаком. Костюмы выглядят как с подиума, гости не отходили от фотозоны весь вечер!	2026-11-29 11:43:57.894	b879a014-ad75-4f66-840c-cbf16e50ea2e
164d5fd5-9849-43c9-aaa1-4f2ba863edfc	Тимур Гайнуллин, ивент-агентство «Арт-Казань»	Корпоратив ко Дню строителя (Татнефть)	5	Номер «Строители» попал точно в тематику вечера. Артисты приехали за полтора часа до выхода, четко отработали по таймингу без единой накладки.	2026-11-29 11:43:57.894	\N
ca38cd55-0eb9-4590-89fa-66314347a983	Екатерина и Марсель	Юбилей в ресторане «Панорама»	5	Очень удобно, что сразу на сайте в калькуляторе рассчитали точную смету с учетом выезда и количества танцоров. Оплатили на площадке после выступления.	2026-11-29 11:43:57.894	\N
\.


--
-- Data for Name: Show; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Show" (id, "numberCode", title, subtitle, description, "eventTag", venue, "dancersRange", duration, price, image, "videoUrl", category) FROM stdin;
b735654d-e918-427f-93be-17c90a58f669	04	СНЕЖИНКИ	Новогодний номер под хиты из фильмов Гайдая	Праздничный новогодний номер в голубых кокошниках и пушистых костюмах под любимые песни из кинофильмов Леонида Гайдая.	Новый год	Корпоративные площадки	от 2 до 5 артисток	03:30 мин	24000	https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-38-36.jpg	\N	stage
f2166378-9c3d-4d78-86bb-5c17d3578038	06	ФРАНЦУЗСКИЙ КАНКАН	Зажигательная атмосфера Парижской богемы	Зажигательный сюжетный и провокационный танец, ассоциирующийся с развлекательной и свободной атмосферой Парижской богемы! Доступен в красно-черном и сине-белом вариантах.	Кабаре / Банкет	Любая площадка	от 3 до 6 артисток	03:30 мин	23000	https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-20-05.jpg	\N	stage
c395cba9-c887-48a8-b154-ce3473e01e15	01	БРОДВЕЙ	Эффектные костюмы с белыми веерами	Шуточный номер с театральными элементами. Сочетание хореографии, хорошей музыки, блеска страз и огромных белых вееров из перьев. Подойдет под любой формат мероприятия — от свадьбы до корпоратива.	Свадьба / Корпоратив	Любая площадка (сцена от 4×3 м)	от 2 до 6 артисток	03:40 мин	24000	https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg	https://storage.yandexcloud.net/kaligo/IMG_4658.MOV	stage
b560418d-d407-4ac8-9160-6d4af64b571d	02	ПРИДВОРНЫЙ БАЛ	Эпоха дворцовых балов и королевский шик	История о роскоши, грации и элегантности, которая перенесет вас в эпоху дворцовых балов и придворных интриг. Королевский шик на ваше мероприятие!	Гала-ужин / Прием	Банкетные залы, отели	от 3 до 6 артисток	03:20 мин	25000	https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-34-55.jpg	\N	stage
bb3f4ab4-9310-4127-84ae-2d1918523db9	03	ДИСКО	Стиль, шик, блеск и атмосфера ретро-вечеринки	Стиль. Шик. Блеск. Свобода. Праздник... Яркий зажигательный номер в стиле диско (несколько вариантов костюмов на выбор).	Вечеринка / Юбилей	Рестораны, клубные сцены	от 2 до 6 артисток	03:15 мин	21000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20143656.png	https://storage.yandexcloud.net/kaligo/IMG_4359.MOV	stage
492fa764-da58-4d5c-95b8-96156aab0f78	05	БРАЗИЛИЯ	Карнавал в Рио-де-Жанейро на вашем празднике	Настоящий бразильский карнавал, как в солнечном Рио-де-Жанейро, у вас на празднике! Красочное шоу с перьевыми рюкзаками и стразами.	Карнавал / Шоу	Любая сцена	от 2 до 6 артисток	03:50 мин	26000	https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-40-27.jpg	https://storage.yandexcloud.net/kaligo/IMG_4883.MOV	stage
2c3765ed-aea1-444c-8019-7a66908b1f49	07	ФЛАМЕНКО	Испанский эмоциональный и жгучий танец	Испанский эмоциональный, экспрессивный и жгучий танец с пышными черно-алыми юбками и выразительной пластикой.	Тематический вечер	Сцена от 4×3 м	от 2 до 4 артисток	03:10 мин	21000	https://storage.yandexcloud.net/kaligo/photo_2026-11-29_14-41-41.jpg	\N	stage
a5b41cff-d7ec-4b05-81fa-61c296f3a355	10	БЕЛЫЕ ЛЕБЕДИ	Нежный номер с большими крыльями для свадьбы	Возможен с балериной, в сопровождении скрипки, как самостоятельный номер или в формате подтанцовки молодоженам под любое музыкальное сопровождение.	Первый танец / Свадьба	Свадебные залы	от 2 до 5 артисток	04:00 мин	27000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20204100.png	https://storage.yandexcloud.net/kaligo/IMG_8781.MOV	stage
d706a834-2972-49c2-b472-70781a5b40a0	18	ДИКИЙ ЗАПАД	Сюжетный ковбойский вестерн-танец	Сюжетный номер в стиле кантри с элементами сцен из экшен-вестернов. Окунитесь с головой в атмосферу ковбоев и Дикого Запада.	Кантри / Вечеринка	Любая площадка	от 3 до 5 артисток	03:25 мин	21000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20211240.png	https://storage.yandexcloud.net/kaligo/IMG_9244.MP4	stage
8ac035d2-31fb-48e8-ac81-141d999cc3e6	11	ПОЛИЦИЯ КРАСОТЫ	Смелое шоу с тростями или барабанами	Смелое и дерзкое шоу для веселых компаний (возможно исполнение с барабанами). Отлично подходит для поздравления мужчин и 23 февраля.	23 февраля / Корпоратив	Клубы, рестораны	от 2 до 5 артисток	03:20 мин	23000	https://storage.yandexcloud.net/kaligo/photo_2026-01-21_00-22-16.jpg	\N	stage
e0f3718e-6198-49a9-bb1d-74e05f241533	16	ЛЕГЕНДА КИТАЙСКОГО ДРАКОНА	Огненный танец с длинными шелковыми веерами	Дракон — символ силы, могущества и удачи. Эффектный выход в черных плащах с золотым драконом и огненный танец с веерами-вейлами.	Восточный / Шоу-открытие	Сцена от 5×4 м	от 3 до 5 артисток	03:45 мин	24000	https://storage.yandexcloud.net/kaligo/photo_2026-11-29_20-45-35.jpg	https://storage.yandexcloud.net/kaligo/IMG_7045.MP4	stage
7fdbc5cf-260c-4856-8a8f-8491992f69c2	12	КАЛИГО (СВЕТОВЫЕ КРЫЛЬЯ)	Фирменный номер со светодиодными крыльями	Таинственный и чарующий фирменный номер. Шоу со световыми крыльями и восточными мотивами — словно светлячки в темноте закружат вас в танце.	Световое шоу	Залы с возможностью затемнения	от 2 до 4 артисток	03:35 мин	25000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20204141.png	https://storage.yandexcloud.net/kaligo/IMG_1294.MP4	stage
18cf6317-808e-4f45-9e18-8641f6135955	14	BLACK RABBITS	Эффектный номер в черных масках и стразах	Осторожно! На наших зайчиков можно засмотреться и забыть обо всем на свете... Такой танец станет отличным подарком для мужской компании.	Мальчишник / Клуб	Клубы, лаунж-зоны	от 3 до 5 артисток	03:10 мин	24000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20204409.png	\N	stage
7279e682-50c3-4cc5-b7cf-4ec962e29ac0	15	90-Е	Неоновый драйв первых дискотек	Шоу «девяностых» — повод вернуться в прошлое, вспомнить моду тех лет, неоновые лосины и любимые танцевальные хиты.	Дискотека 90-х	Любая площадка	от 2 до 5 артисток	03:20 мин	20000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20204438.png	https://storage.yandexcloud.net/kaligo/IMG_8349.MP4	stage
ecc92e9a-7947-4ff1-a7cd-16618cc4e879	17	СТРОИТЕЛИ	Тематический номер для корпоративов и Дня строителя	Яркий тематический номер в касках, комбинезонах и золотых сапогах с реквизитом — хит профессиональных праздников и корпоративов.	День строителя / Проф. праздник	Любая площадка	от 2 до 6 артисток	03:15 мин	22000	https://storage.yandexcloud.net/kaligo/photo_2026-11-04_01-46-36.jpg	\N	stage
57f81e1d-9215-46d5-b1e4-bd665bc2f37a	13	СТИЛЯГИ	Драйвовый рок-н-ролл, буги-вуги и твист 50–60-х	Подвижный танец в характерных стилю платьях в горошек 50–60-х годов. Хореография с элементами буги-вуги, джайва, твиста и рок-н-ролла.	Ретро / Выпускной	Любая площадка	от 3 до 6 артисток	03:15 мин	20000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20204339.png	https://storage.yandexcloud.net/kaligo/IMG_9903.MP4	stage
c851fa08-445d-48b3-92e2-cb8bb5debc58	08	КАЗАН ЙӨРӘГЕ	Татарский лирический танец «Сердце Казани»	Через данную постановку передаем любовь к татарской культуре и традициям. Костюмы в лазурно-белых тонах передают образ мечети Кул Шариф — сердца Казани.	Национальный / Никах	Банкетные залы, официальные приемы	от 3 до 5 артисток	03:45 мин	24000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20203749.png	\N	stage
d7af5ae8-37a4-4a69-be4f-91d69b8c5005	09	ТАТАРСКИЙ ПЛЯСОВОЙ	Заводная хореография веселых подружек	История веселых деревенских подружек. Яркие национальные костюмы с вышивкой, заводная музыка и зажигательная хореография, под которую гости пустятся в пляс.	Национальный праздник	Любая площадка	от 3 до 6 артисток	03:15 мин	22000	https://storage.yandexcloud.net/kaligo/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA%20%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0%202026-11-29%20203807.png	https://storage.yandexcloud.net/kaligo/IMG_1291.MP4	stage
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, email, "passwordHash", "fullName", phone, role, "createdAt") FROM stdin;
b879a014-ad75-4f66-840c-cbf16e50ea2e	client@kaligo.ru	$2b$10$O/EzrHM6xg58GbCSRmT8gefkORIEaEgj7JN2ortX9Nh6A2fMN9PGe	Алина Бикбаева (Заказчик)	+7 (922) 941-27-20	CLIENT	2026-11-29 11:43:57.822
099c7f88-79a1-4234-9f78-a4d4b6644409	artist@kaligo.ru	$2b$10$O/EzrHM6xg58GbCSRmT8gefkORIEaEgj7JN2ortX9Nh6A2fMN9PGe	Софья Вдовина (Артист)	+7 (922) 999-94-40	ARTIST	2026-11-29 11:43:57.833
60f063f8-7edc-4af0-8b1f-e589a8fb023e	admin@kaligo.ru	$2b$10$O/EzrHM6xg58GbCSRmT8gefkORIEaEgj7JN2ortX9Nh6A2fMN9PGe	Татьяна Бикбаева (Админ)	+7 (987) 174-98-69	ADMIN	2026-11-29 11:43:57.835
c6b20b68-39c7-4d0b-993f-79a59d286c5d	alinkabik0@gmail.com	$2b$10$aKmhOqOiOXzsRi4Y82a/BeHM57h11cyS/6iEwHZQWftsVVe6BTvCm	Бикбаева Алина Эдуардовна	+79229412720	ARTIST	2026-11-29 18:49:03.995
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
aea5e86d-20eb-4acf-88ae-84340df1f0df	82d9e0206b369930e6e9d8ffa2159a1206c4403d5b8fe9c1ae9ecc9a63ca1076	2026-11-28 14:43:40.658805+03	20261128114340_init	\N	\N	2026-11-28 14:43:40.488163+03	1
\.


--
-- Name: ArtistSchedule ArtistSchedule_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ArtistSchedule"
    ADD CONSTRAINT "ArtistSchedule_pkey" PRIMARY KEY (id);


--
-- Name: CallbackRequest CallbackRequest_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CallbackRequest"
    ADD CONSTRAINT "CallbackRequest_pkey" PRIMARY KEY (id);


--
-- Name: Costume Costume_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Costume"
    ADD CONSTRAINT "Costume_pkey" PRIMARY KEY (id);


--
-- Name: OrderItem OrderItem_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."OrderItem"
    ADD CONSTRAINT "OrderItem_pkey" PRIMARY KEY (id);


--
-- Name: Order Order_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order"
    ADD CONSTRAINT "Order_pkey" PRIMARY KEY (id);


--
-- Name: Review Review_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Review"
    ADD CONSTRAINT "Review_pkey" PRIMARY KEY (id);


--
-- Name: Show Show_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Show"
    ADD CONSTRAINT "Show_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Order_orderNumber_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Order_orderNumber_key" ON public."Order" USING btree ("orderNumber");


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: ArtistSchedule ArtistSchedule_artistId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ArtistSchedule"
    ADD CONSTRAINT "ArtistSchedule_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: ArtistSchedule ArtistSchedule_orderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ArtistSchedule"
    ADD CONSTRAINT "ArtistSchedule_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES public."Order"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: OrderItem OrderItem_costumeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."OrderItem"
    ADD CONSTRAINT "OrderItem_costumeId_fkey" FOREIGN KEY ("costumeId") REFERENCES public."Costume"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: OrderItem OrderItem_orderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."OrderItem"
    ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES public."Order"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: OrderItem OrderItem_showId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."OrderItem"
    ADD CONSTRAINT "OrderItem_showId_fkey" FOREIGN KEY ("showId") REFERENCES public."Show"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Order Order_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order"
    ADD CONSTRAINT "Order_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Review Review_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Review"
    ADD CONSTRAINT "Review_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- PostgreSQL database dump complete
--

\unrestrict 3LDDuGXrQ0aLIyVyxwUgkzNurfbXcNNsmseSQIYsL23gcEzNJ5b8633sdKe4X28

