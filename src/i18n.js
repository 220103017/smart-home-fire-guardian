import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const savedLanguage = localStorage.getItem("site-language") || "ru";

const resources = {
  ru: {
    translation: {
      nav: {
        services: "Услуги и датчики",
        about: "О нас",
        contacts: "Контакты",
        consultation: "Консультация",
      },

      hero: {
        title: "Smart Home Fire Guardian",
        subtitle: "интеллектуальная система безопасности дома",
        text: "Защита от огня, газа и утечек воды - базовая потребность современного умного дома",
        consultation: "Консультация",
        services: "Услуги и датчики",
      },

      modal: {
        consultationTitle: "Заказать консультацию",
        requestTitle: "Оставить заявку",
        subtitle: "Оставьте свои контакты и мы свяжемся с вами",
        namePlaceholder: "Ваше имя",
        emailPlaceholder: "Email",
        phonePlaceholder: "+7 (000) 000 00 00",
        note: "Нажимая кнопку, вы соглашаетесь с условиями обработки данных.",
        submit: "Отправить",
        sending: "Отправка...",
        successTitle: "Заявка отправлена",
        successText:
          "Мы свяжемся с вами в ближайшее время и подберём решение под ваш проект",
        close: "Закрыть",
      },

      home: {
        marquee: "ЗАЩИТА ДОМА • ЗАЩИТА СЕМЬИ • БЕЗОПАСНОСТЬ 24/7 • ",
        whyBadge: "Intelligent Protection",
        whyTitle: "Почему мы",
        why1:
          "Не просто набор датчиков - единая интеллектуальная система безопасности дома",
        why2:
          "Все устройства связаны между собой и автоматически запускают нужный сценарий при обнаружении угрозы",
        why3:
          "Аналитический модуль оценивает риски и моделирует предотвращение аварийных ситуаций",
        why4: "Система предотвращает проблему до её возникновения",
        contactTitle: "Все еще остались вопросы?",
        contactText:
          "Мы поможем подобрать решение для защиты дома от огня, газа, протечек воды и других аварийных ситуаций.",
        leaveRequest: "Оставить заявку",
      },

      sensors: {
        badge: "Smart Monitoring",
        title: "Наши датчики",
        text:
          "Интеллектуальные сенсоры Smart Home Fire Guardian работают как единая система: обнаруживают угрозу, передают сигнал и запускают нужный сценарий безопасности.",

        s1Title: "Датчик газа и дыма",
        s1Text:
          "Обнаруживает утечку газа и задымление на ранней стадии, мгновенно активируя систему безопасности.",

        s2Title: "Датчик температуры и влажности",
        s2Text:
          "Контролирует микроклимат в помещении, фиксирует резкие отклонения и помогает запускать нужные сценарии.",

        s3Title: "Датчик огня",
        s3Text:
          "Реагирует на появление открытого огня и помогает системе вовремя активировать аварийные действия.",

        s4Title: "Датчик воды",
        s4Text:
          "Обнаруживает протечки и повышенную влажность, предотвращая повреждение дома.",

        s5Title: "Датчик тока",
        s5Text:
          "Отслеживает электрическую нагрузку и помогает системе отключать питание при опасности.",
      },

      servicesPage: {
        badge: "Smart Home Fire Guardian",
        title: "Услуги и датчики",
        text:
          "Полный набор решений для интеллектуальной системы безопасности: от проектирования и внедрения до набора ключевых датчиков, которые работают как единая экосистема защиты дома.",
        all: "Все",
        services: "Услуги",
        sensors: "Датчики",

        serviceTag: "Услуга",
        sensorTag: "Датчик",

        s1Title: "Проектирование системы безопасности",
        s1Text:
          "Подбираем архитектуру Smart Home Fire Guardian под планировку дома, риски объекта и требуемый уровень автоматизации.",

        s2Title: "Монтаж и настройка оборудования",
        s2Text:
          "Устанавливаем датчики, контроллеры и исполнительные устройства, настраиваем корректную совместную работу всех элементов системы.",

        s3Title: "Интеграция сценариев умного дома",
        s3Text:
          "Объединяем датчики и автоматические сценарии: отключение питания, перекрытие воды, запуск вентиляции и уведомления.",

        s4Title: "Аналитика и оценка рисков",
        s4Text:
          "Настраиваем систему так, чтобы она не просто фиксировала событие, а помогала заранее определять потенциально опасные сценарии.",

        s5Title: "Техническое сопровождение",
        s5Text:
          "Проводим обновление, диагностику и поддержку системы после внедрения, чтобы защита дома оставалась стабильной и актуальной.",

        d1Title: "Датчик газа и дыма",
        d1Text:
          "Обнаруживает утечку газа и задымление на ранней стадии, передавая сигнал системе для немедленного запуска защитного сценария.",

        d2Title: "Датчик температуры и влажности",
        d2Text:
          "Контролирует микроклимат помещений, фиксирует резкие отклонения и помогает автоматически запускать вентиляцию.",

        d3Title: "Датчик огня",
        d3Text:
          "Реагирует на появление открытого огня и помогает системе вовремя активировать аварийные действия и оповещение.",

        d4Title: "Датчик воды",
        d4Text:
          "Фиксирует протечки и повышенную влажность, помогая системе перекрыть воду и минимизировать риск повреждений.",

        d5Title: "Датчик тока",
        d5Text:
          "Отслеживает электрическую нагрузку и аномальные показатели, чтобы система могла отключить питание при опасности.",
      },

      aboutPage: {
        badge: "Smart Home Fire Guardian",
        kicker: "Компания в сфере интеллектуальной безопасности дома",
        title1: "Безопасность",
        title2: "предотвращает угрозу",
        text:
          "Smart Home Fire Guardian - это проект интеллектуальной системы, которая объединяет защиту от огня, газа, воды и аварийных ситуаций в единую экосистему умного дома.",

        aboutTag: "О проекте",
        aboutTitle: "Кто мы",
        aboutText1:
          "Мы создаём современную систему безопасности, которая не просто фиксирует опасность, а запускает автоматические действия для защиты дома и его жителей.",
        aboutText2:
          "В основе проекта - идея объединить датчики, аналитику и сценарии реагирования в одно решение, которое работает как целостная система, а не как набор отдельных устройств.",

        missionTag: "Наша миссия",
        missionTitle: "Что мы хотим изменить",
        missionText1:
          "Наша миссия - сделать домашнюю безопасность более умной, доступной и превентивной. Мы хотим, чтобы система помогала не только обнаруживать проблему, но и предотвращать её до критического момента.",
        missionText2:
          "Smart Home Fire Guardian — это шаг к дому, который умеет защищать себя сам и помогать человеку принимать более быстрые и точные решения.",

        teamTag: "Наша команда",
        teamTitle: "Люди, которые создают Smart Home Fire Guardian",
        teamText:
          "Команда проекта объединяет техническое мышление, дизайн, системную логику и видение того, каким должен быть современный безопасный дом.",

        role1: "Разработчик мобильного приложения / Team Lead",
        desc1:
          "Отвечает за мобильное приложение, координирует командную работу и помогает формировать общее направление развития проекта.",

        role2: "Разработчик Arduino и Frontend",
        desc2:
          "Разрабатывает аппаратную часть на Arduino, подключает датчики и исполнительные устройства, а также отвечает за frontend и визуальное представление проекта.",

        role3: "UI/UX Дизайнер",
        desc3:
          "Отвечает за визуальный стиль интерфейса, структуру экранов и то, чтобы взаимодействие с системой было понятным, современным и эстетичным.",

        role4: "Специалист по документации",
        desc4:
          "Подготавливает документацию проекта, систематизирует материалы и помогает оформлять техническую и проектную часть в целостном виде.",

        role5: "Системный аналитик, QA инженер",
        desc5:
          "Занимается аналитикой проекта, помогает структурировать логику системы, оценивать риски и формировать сценарии работы Smart Home Fire Guardian.",

        photoPlaceholder: "Фото",
      },

      contactsPage: {
        badge: "Связаться с нами",
        title: "Давайте обсудим ваш проект",
        text:
          "Мы поможем подобрать решение для вашего дома и ответим на все вопросы по системе Smart Home Fire Guardian.",
        heroButton: "Заказать консультацию",

        tag: "Контакты",
        contactTitle: "Как с нами связаться",
        phone: "Телефон",
        email: "Email",
        location: "Локация",
        format: "Формат работы",
        locationValue: "Алматы / удаленно",
        formatValue:
          "Консультация, проектирование, внедрение и сопровождение, 5/2",

        ctaTag: "Smart Home",
        ctaTitle: "Безопасность начинается с правильного решения",
        ctaText:
          "Наши специалисты помогут вам подобрать оптимальную систему защиты дома и предложат решение под ваш проект, пространство и задачи.",
      },

      footer: {
        contactTitle: "Свяжитесь с нами",
        navTitle: "Навигация",
        rights: "© 2026 Smart Home Fire Guardian. Все права защищены.",
        badge: "Smart Protection",
        title: "Защита дома - защита семьи",
        text:
          "Интеллектуальная система, которая помогает обнаруживать угрозы заранее и предотвращать аварийные ситуации до критического момента.",
        services: "Услуги",
      },
      preview: {
        leftTitle: "Наши услуги",

        s1Title: "Защита от пожара",
        s1Text:
          "Интеллектуальное обнаружение дыма и температуры с быстрым уведомлением пользователя и запуском сценариев безопасности.",

        s2Title: "Контроль утечки газа",
        s2Text:
          "Постоянный мониторинг уровня газа, мгновенное оповещение и повышение общей безопасности жилого пространства.",

        s3Title: "Защита от протечек воды",
        s3Text:
          "Датчики воды помогают быстро обнаружить протечку и предотвратить повреждение помещения и техники.",

        s4Title: "Все услуги",
        s4Text:
          "Перейдите на страницу услуг и датчиков, чтобы подробнее ознакомиться со всей системой и доступными решениями.",

        go: "Перейти",
      },
    },
  },

  en: {
    translation: {
      nav: {
        services: "Services & Sensors",
        about: "About",
        contacts: "Contacts",
        consultation: "Consultation",
      },

      hero: {
        title: "Smart Home Fire Guardian",
        subtitle: "smart home safety system",
        text: "Protection from fire, gas and water leaks is a basic need of a modern smart home",
        consultation: "Consultation",
        services: "Services & Sensors",
      },

      modal: {
        consultationTitle: "Request Consultation",
        requestTitle: "Leave a Request",
        subtitle: "Leave your contact details and we will get in touch with you",
        namePlaceholder: "Your name",
        emailPlaceholder: "Email",
        phonePlaceholder: "+7 (000) 000 00 00",
        note: "By clicking the button, you agree to the data processing terms.",
        submit: "Send",
        sending: "Sending...",
        successTitle: "Request sent",
        successText:
          "We will contact you shortly and help choose the right solution for your project",
        close: "Close",
      },

      home: {
        marquee: "HOME PROTECTION • FAMILY PROTECTION • SECURITY 24/7 • ",
        whyBadge: "Intelligent Protection",
        whyTitle: "Why Us",
        why1:
          "Not just a set of sensors - a single intelligent home safety system",
        why2:
          "All devices are interconnected and automatically launch the right scenario when a threat is detected",
        why3:
          "The analytics module assesses risks and models accident prevention scenarios",
        why4: "The system prevents the problem before it happens",
        contactTitle: "Still have questions?",
        contactText:
          "We will help you choose the right solution to protect your home from fire, gas leaks, water leaks and other emergencies.",
        leaveRequest: "Leave a Request",
      },

      sensors: {
        badge: "Smart Monitoring",
        title: "Our Sensors",
        text:
          "Smart Home Fire Guardian sensors work as a single system: they detect threats, send signals and launch the right safety scenario.",

        s1Title: "Gas and Smoke Sensor",
        s1Text:
          "Detects gas leaks and smoke at an early stage and immediately activates the safety system.",

        s2Title: "Temperature and Humidity Sensor",
        s2Text:
          "Monitors indoor climate, detects sharp deviations and helps launch the right scenarios.",

        s3Title: "Fire Sensor",
        s3Text:
          "Responds to open flame and helps the system activate emergency actions in time.",

        s4Title: "Water Sensor",
        s4Text:
          "Detects leaks and excess moisture, preventing home damage.",

        s5Title: "Current Sensor",
        s5Text:
          "Tracks electrical load and helps the system cut off power in dangerous situations.",
      },

      servicesPage: {
        badge: "Smart Home Fire Guardian",
        title: "Services & Sensors",
        text:
          "A complete set of solutions for an intelligent safety system: from design and implementation to key sensors that work as a single home protection ecosystem.",
        all: "All",
        services: "Services",
        sensors: "Sensors",

        serviceTag: "Service",
        sensorTag: "Sensor",

        s1Title: "Security System Design",
        s1Text:
          "We design Smart Home Fire Guardian architecture based on home layout, risks and required automation level.",

        s2Title: "Installation and Setup",
        s2Text:
          "We install sensors, controllers and actuators, and configure all elements to work together correctly.",

        s3Title: "Smart Home Scenario Integration",
        s3Text:
          "We combine sensors and automated scenarios: power shutdown, water shutoff, ventilation launch and notifications.",

        s4Title: "Analytics and Risk Assessment",
        s4Text:
          "We configure the system not only to detect events but also to help identify dangerous scenarios in advance.",

        s5Title: "Technical Support",
        s5Text:
          "We provide updates, diagnostics and support after implementation so home safety stays stable and relevant.",

        d1Title: "Gas and Smoke Sensor",
        d1Text:
          "Detects gas leaks and smoke at an early stage, sending a signal for immediate activation of the protection scenario.",

        d2Title: "Temperature and Humidity Sensor",
        d2Text:
          "Monitors indoor climate, detects sharp deviations and helps automatically launch ventilation.",

        d3Title: "Fire Sensor",
        d3Text:
          "Responds to open flame and helps the system activate emergency actions and alerts in time.",

        d4Title: "Water Sensor",
        d4Text:
          "Detects leaks and excess moisture, helping the system shut off water and reduce damage risks.",

        d5Title: "Current Sensor",
        d5Text:
          "Tracks electrical load and abnormal values so the system can cut off power in dangerous situations.",
      },

      aboutPage: {
        badge: "Smart Home Fire Guardian",
        kicker: "A company in intelligent home safety",
        title1: "Safety",
        title2: "prevents danger",
        text:
          "Smart Home Fire Guardian is an intelligent system project that combines protection from fire, gas, water leaks and emergency situations into a single smart home ecosystem.",

        aboutTag: "About Project",
        aboutTitle: "Who We Are",
        aboutText1:
          "We create a modern safety system that not only detects danger but also launches automatic actions to protect the home and its residents.",
        aboutText2:
          "At the core of the project is the idea of combining sensors, analytics and response scenarios into one solution that works as a complete system rather than a set of separate devices.",

        missionTag: "Our Mission",
        missionTitle: "What We Want to Change",
        missionText1:
          "Our mission is to make home safety smarter, more accessible and preventive. We want the system not only to detect problems, but to prevent them before a critical moment.",
        missionText2:
          "Smart Home Fire Guardian is a step toward a home that can protect itself and help people make faster and more accurate decisions.",

        teamTag: "Our Team",
        teamTitle: "The people behind Smart Home Fire Guardian",
        teamText:
          "The project team combines technical thinking, design, system logic and a vision of what a modern safe home should be.",

        role1: "Mobile Developer / Team Lead",
        desc1:
          "Responsible for the mobile application, team coordination and the overall project development direction.",

        role2: "Arduino and Frontend Developer",
        desc2:
          "Develops the Arduino-based hardware part, connects sensors and actuators, and is also responsible for frontend and visual presentation.",

        role3: "UI/UX Designer",
        desc3:
          "Responsible for the visual style of the interface, screen structure and making interaction with the system modern and intuitive.",

        role4: "Documentation Specialist",
        desc4:
          "Prepares project documentation, organizes materials and helps present the technical and project part in a coherent way.",

        role5: "System Analyst, QA engineer",
        desc5:
          "Works on project analytics, helps structure system logic, assess risks and define Smart Home Fire Guardian scenarios.",

        photoPlaceholder: "Photo",
      },

      contactsPage: {
        badge: "Contact Us",
        title: "Let’s discuss your project",
        text:
          "We will help you choose the right solution for your home and answer all questions about Smart Home Fire Guardian.",
        heroButton: "Request Consultation",

        tag: "Contacts",
        contactTitle: "How to contact us",
        phone: "Phone",
        email: "Email",
        location: "Location",
        format: "Work Format",
        locationValue: "Almaty / Remote",
        formatValue:
          "Consultation, design, implementation and support, 5/2",

        ctaTag: "Smart Home",
        ctaTitle: "Safety starts with the right decision",
        ctaText:
          "Our specialists will help you choose the best home protection system and offer a solution tailored to your project, space and goals.",
      },

      footer: {
        contactTitle: "Contact us",
        navTitle: "Navigation",
        rights: "© 2026 Smart Home Fire Guardian. All rights reserved.",
        badge: "Smart Protection",
        title: "Home protection - family protection",
        text:
          "An intelligent system that helps detect threats in advance and prevent emergencies before they become critical.",
        services: "Services",
      },
      preview: {
        leftTitle: "Our Services",

        s1Title: "Fire Protection",
        s1Text:
          "Intelligent smoke and temperature detection with fast user notification and automated safety scenarios.",

        s2Title: "Gas Leak Control",
        s2Text:
          "Continuous gas level monitoring, instant alerts and improved overall safety of the living space.",

        s3Title: "Water Leak Protection",
        s3Text:
          "Water sensors help quickly detect leaks and prevent damage to the room and equipment.",

        s4Title: "All Services",
        s4Text:
          "Go to the services and sensors page to learn more about the entire system and available solutions.",

        go: "Open",
      },
    },
  },

  kz: {
    translation: {
      nav: {
        services: "Қызметтер мен датчиктер",
        about: "Біз туралы",
        contacts: "Байланыс",
        consultation: "Кеңес алу",
      },

      hero: {
        title: "Smart Home Fire Guardian",
        subtitle: "ақылды үй қауіпсіздік жүйесі",
        text: "Өрттен, газдан және су ағуынан қорғау - заманауи ақылды үйдің негізгі қажеттілігі",
        consultation: "Кеңес алу",
        services: "Қызметтер мен датчиктер",
      },

      modal: {
        consultationTitle: "Кеңес алуға өтінім",
        requestTitle: "Өтінім қалдыру",
        subtitle: "Байланыс деректеріңізді қалдырыңыз, біз сізбен хабарласамыз",
        namePlaceholder: "Атыңыз",
        emailPlaceholder: "Email",
        phonePlaceholder: "+7 (000) 000 00 00",
        note: "Түймені басу арқылы сіз деректерді өңдеу шарттарымен келісесіз.",
        submit: "Жіберу",
        sending: "Жіберілуде...",
        successTitle: "Өтінім жіберілді",
        successText:
          "Жақын уақытта сізбен хабарласып, жобаңызға сәйкес шешім ұсынамыз",
        close: "Жабу",
      },

      home: {
        marquee: "ҮЙ ҚАУІПСІЗДІГІ • ОТБАСЫ ҚАУІПСІЗДІГІ • ҚАУІПСІЗДІК 24/7 • ",
        whyBadge: "Intelligent Protection",
        whyTitle: "Неге біз",
        why1:
          "Жай ғана датчиктер жиынтығы емес - үй қауіпсіздігінің бірыңғай интеллектуалды жүйесі",
        why2:
          "Барлық құрылғылар өзара байланысып, қауіп анықталған кезде қажетті сценарийді автоматты түрде іске қосады",
        why3:
          "Аналитикалық модуль тәуекелдерді бағалап, апаттардың алдын алу сценарийлерін модельдейді",
        why4: "Жүйе мәселені пайда болмай тұрып алдын алады",
        contactTitle: "Сұрақтарыңыз қалды ма?",
        contactText:
          "Біз үйді өрттен, газдан, су ағуынан және басқа да төтенше жағдайлардан қорғау үшін дұрыс шешімді таңдауға көмектесеміз.",
        leaveRequest: "Өтінім қалдыру",
      },

      sensors: {
        badge: "Smart Monitoring",
        title: "Біздің датчиктер",
        text:
          "Smart Home Fire Guardian интеллектуалды сенсорлары бірыңғай жүйе ретінде жұмыс істейді: қауіпті анықтайды, сигнал береді және қажетті қауіпсіздік сценарийін іске қосады.",

        s1Title: "Газ және түтін датчигі",
        s1Text:
          "Газдың шығуын және түтінді ерте кезеңде анықтап, қауіпсіздік жүйесін дереу іске қосады.",

        s2Title: "Температура және ылғалдылық датчигі",
        s2Text:
          "Бөлме климатын бақылайды, күрт ауытқуларды анықтайды және қажетті сценарийлерді іске қосуға көмектеседі.",

        s3Title: "Өрт датчигі",
        s3Text:
          "Ашық отқа әрекет етіп, жүйеге апаттық әрекеттерді уақытында іске қосуға көмектеседі.",

        s4Title: "Су датчигі",
        s4Text:
          "Су ағуын және артық ылғалдылықты анықтап, үйдің зақымдануын болдырмайды.",

        s5Title: "Ток датчигі",
        s5Text:
          "Электр жүктемесін бақылап, қауіпті жағдайда жүйеге қуатты ажыратуға көмектеседі.",
      },

      servicesPage: {
        badge: "Smart Home Fire Guardian",
        title: "Қызметтер мен датчиктер",
        text:
          "Интеллектуалды қауіпсіздік жүйесіне арналған толық шешімдер жиынтығы: жобалаудан және енгізуден бастап үйді қорғаудың біртұтас экожүйесі ретінде жұмыс істейтін негізгі датчиктерге дейін.",
        all: "Барлығы",
        services: "Қызметтер",
        sensors: "Датчиктер",

        serviceTag: "Қызмет",
        sensorTag: "Датчик",

        s1Title: "Қауіпсіздік жүйесін жобалау",
        s1Text:
          "Үйдің жоспарына, тәуекелдерге және автоматтандыру деңгейіне сәйкес Smart Home Fire Guardian архитектурасын жобалаймыз.",

        s2Title: "Жабдықты орнату және баптау",
        s2Text:
          "Датчиктерді, контроллерлерді және атқарушы құрылғыларды орнатып, барлық элементтердің дұрыс жұмысын баптаймыз.",

        s3Title: "Ақылды үй сценарийлерін біріктіру",
        s3Text:
          "Датчиктер мен автоматты сценарийлерді біріктіреміз: электрді өшіру, суды жабу, желдетуді іске қосу және хабарламалар.",

        s4Title: "Аналитика және тәуекелді бағалау",
        s4Text:
          "Жүйені тек оқиғаны тіркеп қана қоймай, қауіпті сценарийлерді алдын ала анықтауға көмектесетіндей етіп баптаймыз.",

        s5Title: "Техникалық сүйемелдеу",
        s5Text:
          "Енгізуден кейін жүйе тұрақты және өзекті болып қалуы үшін жаңарту, диагностика және қолдау көрсетеміз.",

        d1Title: "Газ және түтін датчигі",
        d1Text:
          "Газдың шығуын және түтінді ерте кезеңде анықтап, қорғаныс сценарийін дереу іске қосу үшін жүйеге сигнал жібереді.",

        d2Title: "Температура және ылғалдылық датчигі",
        d2Text:
          "Бөлме климатын бақылайды, күрт ауытқуларды анықтайды және желдетуді автоматты түрде іске қосуға көмектеседі.",

        d3Title: "Өрт датчигі",
        d3Text:
          "Ашық от пайда болғанда әрекет етіп, жүйеге апаттық әрекеттер мен ескертуді уақытында іске қосуға көмектеседі.",

        d4Title: "Су датчигі",
        d4Text:
          "Су ағуын және артық ылғалдылықты анықтап, суды жабуға және шығын тәуекелін азайтуға көмектеседі.",

        d5Title: "Ток датчигі",
        d5Text:
          "Электр жүктемесін және қалыптан тыс көрсеткіштерді бақылап, қауіпті жағдайда электрді ажыратуға мүмкіндік береді.",
      },

      aboutPage: {
        badge: "Smart Home Fire Guardian",
        kicker: "Үйдің интеллектуалды қауіпсіздігі саласындағы компания",
        title1: "Қауіпсіздік",
        title2: "қауіпті алдын алады",
        text:
          "Smart Home Fire Guardian - өрттен, газдан, су ағуынан және төтенше жағдайлардан қорғауды ақылды үйдің біртұтас экожүйесіне біріктіретін интеллектуалды жүйе жобасы.",

        aboutTag: "Жоба туралы",
        aboutTitle: "Біз кімбіз",
        aboutText1:
          "Біз қауіпті жай ғана анықтап қоймай, үй мен оның тұрғындарын қорғау үшін автоматты әрекеттерді іске қосатын заманауи қауіпсіздік жүйесін жасаймыз.",
        aboutText2:
          "Жобаның негізінде датчиктерді, аналитиканы және әрекет ету сценарийлерін біртұтас жүйе ретінде жұмыс істейтін бір шешімге біріктіру идеясы жатыр.",

        missionTag: "Біздің миссия",
        missionTitle: "Нені өзгерткіміз келеді",
        missionText1:
          "Біздің миссиямыз - үй қауіпсіздігін ақылдырақ, қолжетімді және алдын алушы ету. Жүйе мәселені тек анықтап қана қоймай, оны қауіпті деңгейге жетпей тұрып болдырмауға көмектесуін қалаймыз.",
        missionText2:
          "Smart Home Fire Guardian - өзін өзі қорғай алатын және адамға тез әрі дұрыс шешім қабылдауға көмектесетін үйге жасалған қадам.",

        teamTag: "Біздің команда",
        teamTitle: "Smart Home Fire Guardian жобасын жасайтын адамдар",
        teamText:
          "Жоба командасы техникалық ойлауды, дизайнды, жүйелік логиканы және заманауи қауіпсіз үй туралы көзқарасты біріктіреді.",

        role1: "Мобильді қосымша әзірлеушісі / Team Lead",
        desc1:
          "Мобильді қосымшаға жауап береді, команда жұмысын үйлестіреді және жобаның жалпы даму бағытын қалыптастыруға көмектеседі.",

        role2: "Arduino және Frontend әзірлеушісі",
        desc2:
          "Arduino негізіндегі аппараттық бөлікті әзірлейді, датчиктер мен атқарушы құрылғыларды қосады, сондай-ақ frontend пен визуалды көрсетілімге жауап береді.",

        role3: "UI/UX Дизайнер",
        desc3:
          "Интерфейстің визуалды стиліне, экрандар құрылымына және жүйемен өзара әрекеттесудің түсінікті әрі заманауи болуына жауап береді.",

        role4: "Құжаттама маманы",
        desc4:
          "Жобалық құжаттаманы дайындайды, материалдарды жүйелейді және техникалық әрі жобалық бөлікті біртұтас түрде рәсімдеуге көмектеседі.",

        role5: "Жүйелік аналитик, QA инженер",
        desc5:
          "Жоба аналитикасымен айналысады, жүйе логикасын құрылымдауға, тәуекелдерді бағалауға және Smart Home Fire Guardian сценарийлерін қалыптастыруға көмектеседі.",

        photoPlaceholder: "Фото",
      },

      contactsPage: {
        badge: "Бізбен байланысу",
        title: "Жобаңызды талқылайық",
        text:
          "Біз үйіңізге лайық шешімді таңдауға көмектесеміз және Smart Home Fire Guardian жүйесі бойынша барлық сұрақтарға жауап береміз.",
        heroButton: "Кеңес алуға өтінім",

        tag: "Байланыс",
        contactTitle: "Бізбен қалай байланысуға болады",
        phone: "Телефон",
        email: "Email",
        location: "Орналасу",
        format: "Жұмыс форматы",
        locationValue: "Алматы ",
        formatValue:
          "Кеңес беру, жобалау, енгізу және сүйемелдеу, 5/2",

        ctaTag: "Smart Home",
        ctaTitle: "Қауіпсіздік дұрыс шешімнен басталады",
        ctaText:
          "Біздің мамандар үйді қорғаудың ең тиімді жүйесін таңдауға және жобаңызға, кеңістігіңізге және міндеттеріңізге сай шешім ұсынуға көмектеседі.",
      },

      footer: {
        contactTitle: "Бізбен байланысыңыз",
        navTitle: "Навигация",
        rights: "© 2026 Smart Home Fire Guardian. Барлық құқықтар қорғалған.",
        badge: "Smart Protection",
        title: "Үй қорғанысы - отбасы қорғанысы",
        text:
          "Қауіптерді алдын ала анықтап, төтенше жағдайлардың сыни сәтке жетуіне жол бермейтін интеллектуалды жүйе.",
        services: "Қызметтер",
      },
      preview: {
        leftTitle: "Біздің қызметтер",

        s1Title: "Өрттен қорғау",
        s1Text:
          "Түтін мен температураны интеллектуалды анықтау, пайдаланушыны жылдам хабардар ету және қауіпсіздік сценарийлерін іске қосу.",

        s2Title: "Газдың ағуын бақылау",
        s2Text:
          "Газ деңгейін тұрақты бақылау, жедел хабарлама жіберу және тұрғын үй кеңістігінің жалпы қауіпсіздігін арттыру.",

        s3Title: "Су ағуынан қорғау",
        s3Text:
          "Су датчиктері су ағуын тез анықтауға және бөлме мен техниканың зақымдануын болдырмауға көмектеседі.",

        s4Title: "Барлық қызметтер",
        s4Text:
          "Барлық жүйе мен қолжетімді шешімдермен толығырақ танысу үшін қызметтер мен датчиктер бетіне өтіңіз.",

        go: "Өту",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "ru",
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("site-language", lng);
});

export default i18n;