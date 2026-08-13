/**
 * Coffee Circus Drži Prži - Main Script
 * Multi-language Engine (SR, EN, RU) & Dynamic Menu / Reviews
 */

const translations = {
    sr: {
        nav_about: "O nama",
        nav_menu: "Meni",
        nav_reviews: "Utisci",
        nav_location: "Lokacija",
        call_us: "Pozovi",
        hero_reviews_count: "(130+ recenzija)",
        hero_title: "Prostor stvoren za uživanje u vrhunskoj kafi.",
        hero_subtitle: "Topla estetika starog kamena, zelenila i pažljivo pripremljenih espresso zrna u samom centru Podgorice.",
        hero_cta_menu: "Pogledaj Meni",
        hero_cta_call: "Pozovi nas",
        info_address_label: "Adresa",
        info_hours_label: "Radno vreme",
        info_hours_val: "Ponedeljak – Nedelja: 08:00 – 23:00",
        vibe_tag: "AMBIJENT & ATMOSFERA",
        vibe_title: "Kao u gostima kod bliskog prijatelja",
        vibe_p1: "Kombinacija kamenih zidova, toplog drveta, sobnih biljaka i pažljivo odabrane muzike stvara jedinstveno utočište za rad, opuštanje ili razgovor.",
        vibe_p2: "Svaka šolja kafe sprema se sa tačno 18 grama sveže mlevenih zrna najvišeg kvaliteta.",
        feat_plants: "Puno zelenila",
        feat_gram: "18g sveže kafe",
        feat_music: "Sjajna muzika",
        feat_pastry: "Sveži kruasani",
        menu_tag: "JELOVNIK & KARTA PIĆA",
        menu_title: "Naš Meni",
        menu_note: "Svaka kafa se priprema sa 18g sveže mlevene kafe",
        banner_title: "Sveža peciva & Specijaliteti od kafe",
        banner_desc: "Uživajte u našim bezglutenskim kolačima, svežim kroasanima i hladno ceđenim sokovima.",
        reviews_tag: "ISKUSTVA GOSTIJU",
        reviews_title: "Šta kažu naši posetioci",
        reviews_based_on: "na osnovu 130+ Google recenzija",
        location_tag: "PRONAĐITE NAS",
        location_title: "Vidimo se u centru Podgorice",
        loc_address_title: "Adresa",
        loc_phone_title: "Telefon",
        loc_hours_title: "Radno Vreme",
        loc_hours_text: "Ponedeljak – Nedelja: 08:00 – 23:00",
        btn_call_direct: "Pozovi odmah",
        footer_desc: "Topla atmosfera, vrhunska kafa i prijatne vibracije u Podgorici.",
        footer_contact_title: "Kontakt & Informacije"
    },
    en: {
        nav_about: "About",
        nav_menu: "Menu",
        nav_reviews: "Reviews",
        nav_location: "Location",
        call_us: "Call",
        hero_reviews_count: "(130+ reviews)",
        hero_title: "A space crafted for pure coffee appreciation.",
        hero_subtitle: "Warm stone aesthetics, lush greenery, and meticulously brewed specialty coffee in the heart of Podgorica.",
        hero_cta_menu: "Explore Menu",
        hero_cta_call: "Call Us",
        info_address_label: "Address",
        info_hours_label: "Opening Hours",
        info_hours_val: "Monday – Sunday: 8:00 AM – 11:00 PM",
        vibe_tag: "ATMOSPHERE & VIBE",
        vibe_title: "Feels like visiting a close friend",
        vibe_p1: "Ancient stone texture paired with warm wood, indoor plants, and a fantastic playlist create a welcoming refuge to work, chat, or unwind.",
        vibe_p2: "Every single coffee is brewed using 18 grams of freshly ground high-grade beans.",
        feat_plants: "Lush Greenery",
        feat_gram: "18g Fresh Coffee",
        feat_music: "Curated Playlist",
        feat_pastry: "Fresh Pastries",
        menu_tag: "MENU & DRINKS",
        menu_title: "Our Menu",
        menu_note: "Each coffee is prepared with 18g of freshly ground coffee",
        banner_title: "Fresh Croissants & Specialty Brews",
        banner_desc: "Indulge in organic gluten-free cakes, freshly baked croissants, and cold pressed juice blends.",
        reviews_tag: "GUEST REVIEWS",
        reviews_title: "What Visitors Say",
        reviews_based_on: "based on 130+ Google reviews",
        location_tag: "FIND US",
        location_title: "Visit Us in Downtown Podgorica",
        loc_address_title: "Address",
        loc_phone_title: "Phone",
        loc_hours_title: "Hours",
        loc_hours_text: "Monday – Sunday: 8:00 AM – 11:00 PM",
        btn_call_direct: "Call Directly",
        footer_desc: "Cozy atmosphere, outstanding specialty coffee, and great vibes in Podgorica.",
        footer_contact_title: "Contact & Info"
    },
    ru: {
        nav_about: "О нас",
        nav_menu: "Меню",
        nav_reviews: "Отзывы",
        nav_location: "Локация",
        call_us: "Позвонить",
        hero_reviews_count: "(130+ отзывов)",
        hero_title: "Уютное пространство для ценителей хорошего кофе.",
        hero_subtitle: "Атмосфера старинного камня, живые растения и свежесваренный спешелти кофе в самом центре Подгорицы.",
        hero_cta_menu: "Смотреть Меню",
        hero_cta_call: "Позвонить",
        info_address_label: "Адрес",
        info_hours_label: "Часы работы",
        info_hours_val: "Понедельник – Воскресенье: 08:00 – 23:00",
        vibe_tag: "АМБИЕНТ И АТМОСФЕРА",
        vibe_title: "Будто пришел в гости к друзьям",
        vibe_p1: "Текстура исторического камня, теплое дерево, комнатные растения и отличный плейлист создают комфортную обстановку для работы и отдыха.",
        vibe_p2: "Каждая чашка готовится строго из 18 грамм свежесмолотого кофе.",
        feat_plants: "Много растений",
        feat_gram: "18г свежего кофе",
        feat_music: "Отличная музыка",
        feat_pastry: "Свежая выпечка",
        menu_tag: "МЕНЮ И НАПИТКИ",
        menu_title: "Наше Меню",
        menu_note: "Каждая порция кофе готовится из 18г свежесмолотого зерна",
        banner_title: "Свежие круассаны и десерты",
        banner_desc: "Попробуйте наши безглютеновые торты, выпечку и натуральные соки.",
        reviews_tag: "ОТЗЫВЫ GOOGLE",
        reviews_title: "Отзывы гостей",
        reviews_based_on: "на основе 130+ отзывов Google",
        location_tag: "ГДЕ МЫ",
        location_title: "Ждем вас в центре Подгорицы",
        loc_address_title: "Адрес",
        loc_phone_title: "Телефон",
        loc_hours_title: "Режим работы",
        loc_hours_text: "Понедельник – Воскресенье: 08:00 – 23:00",
        btn_call_direct: "Позвонить сейчас",
        footer_desc: "Уютная атмосфера, отличный кофе и приятное настроение в Подгорице.",
        footer_contact_title: "Контакты"
    }
};

/* --- MENU DATA (SR, EN, RU) --- */
const menuData = {
    categories: [
        { id: "hot_coffee", name: { sr: "☕ Topla Kafa", en: "☕ Hot Coffees", ru: "☕ Горячий Кофе" } },
        { id: "cold_coffee", name: { sr: "🧊 Hladna Kafa", en: "🧊 Cold Coffees", ru: "🧊 Холодный Кофе" } },
        { id: "brew_coffee", name: { sr: "🫗 Filter & Brew", en: "🫗 Brew Coffees", ru: "🫗 Фильтр-Кофе" } },
        { id: "other_drinks", name: { sr: "🍵 Čaj & Specijaliteti", en: "🍵 Chai & Tea", ru: "🍵 Чай и Специальные" } },
        { id: "cold_drinks", name: { sr: "🥤 Sokovi & Osveženja", en: "🥤 Cold Drinks & Juices", ru: "🥤 Соки и Напитки" } },
        { id: "alcohol", name: { sr: "🍷 Alkohol", en: "🍷 Alcohol", ru: "🍷 Алкоголь" } },
        { id: "snacks", name: { sr: "🥐 Kolači & Sendviči", en: "🥐 Cakes & Sandwiches", ru: "🥐 Десерты и Сэндвичи" } }
    ],
    items: {
        hot_coffee: [
            { name: "Espresso", price: "2.2 €", desc: { sr: "18g sveže mlevene kafe", en: "18g freshly grounded coffee", ru: "18г свежесмолотого кофе" } },
            { name: "Espresso Single Origin", price: "3.0 €", desc: { sr: "Ekskluzivno zrno jedno poreklo", en: "Single origin specialty beans", ru: "Спешелти зерно моносорта" } },
            { name: "Long Black", price: "2.2 €", desc: { sr: "Dupli espresso preko tople vode", en: "Double espresso over hot water", ru: "Двойной эспрессо с горячей водой" } },
            { name: "Americano", price: "2.2 €", desc: { sr: "Klasičan americano", en: "Classic americano brew", ru: "Классический американо" } },
            { name: "Macchiato", price: "2.5 €", desc: { sr: "Espresso sa kapljicom mlečne pene", en: "Espresso with a dash of foamed milk", ru: "Эспрессо с каплей молочной пены" } },
            { name: "Cortado", price: "2.5 €", desc: { sr: "Jednak odnos espressa i toplog mleka", en: "Equal parts espresso and steamed milk", ru: "Эспрессо и теплое молоко в равных долях" } },
            { name: "Capuccino", price: "2.7 €", desc: { sr: "Espresso sa svilenkastom mlečnom penom", en: "Espresso with silky steamed milk foam", ru: "Эспрессо с шелковистой молочной пеной" } },
            { name: "Flat White", price: "3.0 €", desc: { sr: "Dupli ristretto sa finom mlečnom penom", en: "Double shot ristretto with microfoam", ru: "Двойной ристретто с нежной пеной" } },
            { name: "Latte", price: "3.2 €", desc: { sr: "Blaga kafa sa dosta toplog mleka", en: "Smooth espresso with steamed milk", ru: "Мягкий кофе с большим количеством молока" } },
            { name: "Mocha", price: "4.0 €", desc: { sr: "Espresso, kvalitetna čokolada i mleko", en: "Espresso with rich chocolate and milk", ru: "Эспрессо с шоколадом и молоком" } },
            { name: "Turkish", price: "2.0 €", desc: { sr: "Tradicijski pripremljena turska kafa", en: "Traditionally prepared Turkish coffee", ru: "Традиционный кофе по-турецки" } }
        ],
        cold_coffee: [
            { name: "Fredo Espresso", price: "2.7 €", desc: { sr: "Mutljeni ledeni espresso", en: "Frothed iced espresso", ru: "Взбитый эспрессо со льдом" } },
            { name: "Fredo Capuccino", price: "3.5 €", desc: { sr: "Fredo espresso sa hladnom krem penom", en: "Fredo espresso topped with cold milk foam", ru: "Фредо эспрессо с холодной молочной пеной" } },
            { name: "Iced Americano", price: "2.7 €", desc: { sr: "Espresso sa hladnom vodom i ledom", en: "Espresso poured over cold water and ice", ru: "Эспрессо со льдом и холодной водой" } },
            { name: "Iced Latte", price: "3.5 €", desc: { sr: "Hladno mleko, espresso i led", en: "Cold milk, espresso shot, and ice", ru: "Холодное молоко, эспрессо и лед" } },
            { name: "Espresso Tonic", price: "5.5 €", desc: { sr: "Espresso, premium tonik i led", en: "Espresso shot over premium tonic & ice", ru: "Эспрессо с премиальным тоником и льдом" } }
        ],
        brew_coffee: [
            { name: "Cold Brew", price: "4.0 €", desc: { sr: "Hladno ceđena kafa odstojala 12h", en: "Slow cold extracted coffee 12h", ru: "Кофе холодной экстракции 12 часов" } },
            { name: "V60", price: "4.5 €", desc: { sr: "Ručno preliven filter sa voćnim notama", en: "Hand pour-over with complex floral notes", ru: "Воронка hand pour-over" } },
            { name: "Chemex", price: "4.5 €", desc: { sr: "Čist i izbalansiran ukus filter kafe", en: "Clean and balanced pour-over brew", ru: "Чистый и сбалансированный фильтр-кофе" } },
            { name: "250g Coffee Bag", price: "Sale", desc: { sr: "Kafa u zrnu za poneti", en: "Whole bean coffee bag for home", ru: "Свежеобжаренное зерно 250g домой" } }
        ],
        other_drinks: [
            { name: "Chai Latte", price: "3.5 € | 4.0 €", desc: { sr: "Aromatični začinjeni čaj sa mlekom (Topli | Ledeni)", en: "Spiced aromatic chai with milk (Hot | Iced)", ru: "Пряный чай чай-латте (Горячий | Холодный)" } },
            { name: "Dirty Chai Latte", price: "4.5 € | 5.0 €", desc: { sr: "Chai Latte sa doom espressa (Topli | Ledeni)", en: "Chai Latte with an added shot of espresso", ru: "Чай-латте с порцией эспрессо" } },
            { name: "Very Dirty Chai Latte", price: "6.0 € | 6.5 €", desc: { sr: "Chai, kafa i Baileys liker", en: "Chai, espresso, and Baileys liqueur", ru: "Чай-латте, эспрессо и Baileys" } },
            { name: "Tea / Čaj", price: "2.5 € | 3.0 €", desc: { sr: "Odabrani prirodni čajevi", en: "Selection of premium loose teas", ru: "Отборный чаи (Горячий | Холодный)" } },
            { name: "Dodatni Sirupi / Syrups", price: "0.60 €", desc: { sr: "Vanila, Lešnik, Karamela", en: "Vanilla, Hazelnut, Caramel", ru: "Ваниль, Фундук, Карамель" } },
            { name: "Biljna Mleka / Alt Milks", price: "0.60 €", desc: { sr: "Ovas, Badem, Kokos", en: "Oat, Almond, Coconut", ru: "Овсяное, Миндальное, Кокосовое" } }
        ],
        cold_drinks: [
            { name: "Water / Voda 0.25l", price: "1.7 €", desc: { sr: "Negazirana prirodna voda", en: "Still mineral water", ru: "Минеральная вода без газа" } },
            { name: "Sparkling Water 0.25l", price: "1.7 €", desc: { sr: "Gazirana mineralna voda", en: "Sparkling mineral water", ru: "Газированная вода" } },
            { name: "Coca-Cola / Zero", price: "2.8 €", desc: { sr: "Original ili Zero 0.25l", en: "Classic or Zero 0.25l", ru: "Классика или Зеро" } },
            { name: "Tonic Thomas Henry", price: "4.0 €", desc: { sr: "Premium tonik vodica", en: "Premium tonic water", ru: "Премиум тоник" } },
            { name: "Limunada", price: "2.5 €", desc: { sr: "Sveže ceđeni sok od limuna", en: "Freshly squeezed lemonade", ru: "Свежевыжатый лимонад" } },
            { name: "Pomorandža", price: "3.3 €", desc: { sr: "100% ceđena pomorandža", en: "Freshly squeezed orange juice", ru: "Свежевыжатый апельсиновый сок" } },
            { name: "Citrus Mix", price: "3.5 €", desc: { sr: "Pomorandža, limun, grejpfrut", en: "Orange, lemon, grapefruit mix", ru: "Микс апельсина, лимона и грейпфрута" } },
            { name: "Detox Mix", price: "3.5 €", desc: { sr: "Jabuka, pomorandža, šargarepa, cvekla", en: "Apple, orange, carrot, beetroot", ru: "Яблоко, апельсин, морковь, свекла" } },
            { name: "Circus Mix", price: "3.5 €", desc: { sr: "Ananas, jabuka, đumbir, nana", en: "Pineapple, apple, ginger, mint leaf", ru: "Ананас, яблоко, имбирь, мята" } }
        ],
        alcohol: [
            { name: "Nikšićko Pivo 0.33l", price: "3.5 €", desc: { sr: "Lokalno lager pivo", en: "Local Montenegrin lager beer", ru: "Местное лагерное пиво" } },
            { name: "Corona 0.355l", price: "5.0 €", desc: { sr: "Meksičko svetlo pivo", en: "Mexican pale lager", ru: "Светлое пиво Corona" } },
            { name: "Leffe Tamni 0.33l", price: "5.0 €", desc: { sr: "Belgijsko tamno pivo", en: "Belgian dark abbey ale", ru: "Бельгийское темное пиво" } },
            { name: "Malvazija (Čaša)", price: "5.0 €", desc: { sr: "Belo vino vrhunskog kvaliteta", en: "Quality white wine glass", ru: "Бокал белого вина Мальвазия" } },
            { name: "Pro Corde (Čaša)", price: "5.0 €", desc: { sr: "Crnogorsko crveno vrhunsko vino", en: "Montenegrin premium red wine", ru: "Черногорское красное вино" } },
            { name: "Rakija (Dunja / Šljiva)", price: "4.5 €", desc: { sr: "Domaća rakija od dunje ili šljive", en: "Traditional Quince or Plum rakija", ru: "Домашняя ракия из айвы или сливы" } },
            { name: "Monkey Shoulder / Jameson BB", price: "5.0 € - 5.5 €", desc: { sr: "Premium viski", en: "Blended malt & Irish whiskey", ru: "Премиум виски" } },
            { name: "Prosecco", price: "8.0 €", desc: { sr: "Penušavo italijansko vino", en: "Italian sparkling wine", ru: "Итальянское просекко" } },
            { name: "Espresso Martini", price: "8.0 €", desc: { sr: "Espresso, votka i liker od kafe", en: "Fresh espresso, vodka, coffee liqueur", ru: "Свежий эспрессо, водка, кофейный ликер" } }
        ],
        snacks: [
            { name: "Croissant Plain / Prazan", price: "2.2 €", desc: { sr: "Svež puter kroasan", en: "Freshly baked butter croissant", ru: "Свежий сливочный круассан" } },
            { name: "Croissant Chocolate / Pistachio", price: "3.5 €", desc: { sr: "Kroasan sa čokoladom ili pistaćima", en: "Rich chocolate or pistachio croissant", ru: "Круассан с шоколадом или фисташкой" } },
            { name: "Cherry & Almond Cake", price: "5.0 €", desc: { sr: "Bademovo brašno, organska pšenica, ovas, jabuke i višnje", en: "Almond flour, organic wheat, oat milk, apples & cherries", ru: "Миндальная мука, органическая пшеница, овсяное молоко, яблоки и вишня" } },
            { name: "Choco Zucchini Banana Bread", price: "5.0 €", desc: { sr: "Bezglutensko kokosovo brašno, tamna čokolada, lešnik", en: "Gluten-free coconut flour, Belgian cocoa, hazelnut & banana", ru: "Безглютеновый банановый хлеб с какао, кабачком и фундуком" } },
            { name: "Gluten Free Medovik", price: "5.0 €", desc: { sr: "Rižino brašno, prirodni med, maslac i kisela pavlaka", en: "Rice & gluten-free flour, natural honey, butter, sour cream", ru: "Безглютеновый медовик на рисовой муке s натуральным медом" } },
            { name: "Prosciutto Sandwich", price: "5.5 €", desc: { sr: "Pršuta, rukola, mocarela, pesto sos", en: "Prosciutto, rucola, mozzarella, pesto sauce", ru: "Прошутто, руккола, моцарелла, соус песто" } },
            { name: "Avocado Hummus Sandwich", price: "5.0 €", desc: { sr: "Avokado, pečena paprika, rukola, krastavac, humus", en: "Avocado, roasted pepper, rucola, cucumber, hummus", ru: "Авокадо, печеный перец, руккола, огурец, хумус" } }
        ]
    }
};

/* --- REVIEWS DATA (SR, EN, RU) --- */
const reviewsData = [
    {
        author: "Lucas",
        rating: 5,
        text: {
            sr: "Ovaj kafić je bio jedno od najboljih otkrića u Podgorici. Atmosfera je izuzetno prijatna i udobna, sve deluje novo i sređeno, a i dalje ima šarm lokalnog mesta. Biljke u prostoru čine ga još ugodnijim. Muzička lista je uvek fantastična. Kafa je odlična, cene fer, a usluga uvek pažljiva i ljubazna.",
            en: "This café was one of the best finds during my time in Podgorica. The atmosphere is incredibly pleasant and cozy, everything feels new and well maintained while still giving off the charm of a traditional local spot. The plants throughout the space make it feel even more welcoming. The playlist is always fantastic. Excellent coffee, fair prices, and friendly service.",
            ru: "Эта кофейня стала одной из лучших находок в Подгорице. Атмосфера невероятно приятная и уютная, все выглядит новым и ухоженным, но при этом сохраняет шарм традиционного местного места. Растения делают пространство еще более теплым. Плейлист всегда фантастический! Кофе отличный, цены честные, а сервис доброжелательный."
        }
    },
    {
        author: "Ano",
        rating: 5,
        text: {
            sr: "Ako cenite dobru kafu i prijatnu, opuštenu atmosferu, morate doći ovde. Toliko lepih detalja na ovom mestu, skoro kao u umetničkom muzeju :) Veoma ljubazno osoblje.",
            en: "If you appreciate good Coffee and a nice chilly atmosphere you have to come here. So many lovely Details in this place, its Like an Art Museum :) very friendly Service.",
            ru: "Если вы цените хороший кофе и приятную расслабленную атмосферу, вам обязательно нужно сюда зайти. В этом месте так много милых деталей, будто в музее искусств :) Очень дружелюбный сервис."
        }
    },
    {
        author: "Ruben van S",
        rating: 5,
        text: {
            sr: "Sjajna kafa u centru grada sa lepom baštom, ali i super kul enterijerom. I iznad svega — vrhunski kvalitet kafe!",
            en: "Great coffee place downtown with a nice outdoor terrace but also a super cool interior. And above all quality coffee!",
            ru: "Отличное кофейное место в центре города с прекрасной террасой и очень крутым интерьером. И самое главное — высококачественный кофе!"
        }
    },
    {
        author: "Magdalena Weber",
        rating: 5,
        text: {
            sr: "Popila sam kapućino sa ovsenim mlekom i pojela kroasan od pistaća — bilo je prosto sjajno! Konobari su bili predivni, a ambijent neverovatan. Obavezno se vraćam!",
            en: "I had a cappuccino with oat milk and a pistachio croissant and it was just great! The waiters were lovely and the ambience and vibe was just amazing. Love this place and will def come back here",
            ru: "Я пила капучино на овсяном молоке и фисташковый круассан — это было просто великолепно! Официанты очень милые, а атмосфера и вайб потрясающие. Обязательно вернусь сюда снова."
        }
    }
];

let currentLang = 'sr';
let currentCategory = 'hot_coffee';

document.addEventListener('DOMContentLoaded', () => {
    initLangSwitcher();
    initMobileMenu();
    renderCategories();
    renderMenu();
    renderReviews();
    setYear();
});

function setYear() {
    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();
}

/* --- LANGUAGE SWITCHER --- */
function initLangSwitcher() {
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang && lang !== currentLang) {
                currentLang = lang;
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                updatePageLanguage();
            }
        });
    });
}

function updatePageLanguage() {
    // Update text elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Re-render Dynamic components
    renderCategories();
    renderMenu();
    renderReviews();
}

/* --- MOBILE MENU DRAWER --- */
function initMobileMenu() {
    const toggle = document.getElementById('mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (toggle && drawer) {
        toggle.addEventListener('click', () => {
            drawer.classList.toggle('open');
            toggle.classList.toggle('active');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                drawer.classList.remove('open');
                toggle.classList.remove('active');
            });
        });
    }
}

/* --- MENU RENDERER --- */
function renderCategories() {
    const catContainer = document.getElementById('menuCategories');
    if (!catContainer) return;

    catContainer.innerHTML = '';
    menuData.categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `cat-btn ${cat.id === currentCategory ? 'active' : ''}`;
        btn.textContent = cat.name[currentLang];
        btn.addEventListener('click', () => {
            currentCategory = cat.id;
            renderCategories();
            renderMenu();
        });
        catContainer.appendChild(btn);
    });
}

function renderMenu() {
    const displayArea = document.getElementById('menuDisplayArea');
    if (!displayArea) return;

    displayArea.innerHTML = '';
    const items = menuData.items[currentCategory] || [];

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item-card';

        const descText = item.desc[currentLang] || '';

        card.innerHTML = `
            <div>
                <div class="item-top">
                    <h3 class="item-title">${item.name}</h3>
                    <span class="item-price">${item.price}</span>
                </div>
                <p class="item-desc">${descText}</p>
            </div>
        `;

        displayArea.appendChild(card);
    });
}

/* --- REVIEWS RENDERER --- */
function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;

    grid.innerHTML = '';
    reviewsData.forEach(rev => {
        const card = document.createElement('div');
        card.className = 'review-card';

        const starsStr = '★'.repeat(rev.rating);

        card.innerHTML = `
            <p class="review-text">"${rev.text[currentLang]}"</p>
            <div class="review-author-box">
                <span class="author-name">${rev.author}</span>
                <span class="review-stars">${starsStr}</span>
            </div>
        `;

        grid.appendChild(card);
    });
}