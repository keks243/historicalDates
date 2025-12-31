interface TimelineSegment {
  id: number;
  startYear: number;
  endYear: number;
  title: string;
  events: Array<{
    id: number;
    year: number;
    description: string;
  }>;
}

export const timelineSegments: TimelineSegment[] = [
  {
    id: 0,
    startYear: 1900,
    endYear: 1915,
    title: "Наука",
    events: [
      {
        id: 1,
        year: 1900,
        description: "Макс Планк формулирует квантовую теорию",
      },
      {
        id: 2,
        year: 1905,
        description:
          "Альберт Эйнштейн публикует специальную теорию относительности",
      },
      {
        id: 3,
        year: 1911,
        description: "Эрнест Резерфорд открывает атомное ядро",
      },
      {
        id: 4,
        year: 1913,
        description: "Нильс Бор создает квантовую модель атома водорода",
      },
      {
        id: 5,
        year: 1915,
        description: "Альберт Эйнштейн завершает общую теорию относительности",
      },
      { id: 6, year: 1915, description: "Открытие витаминов Казимиром Функом" },
    ],
  },
  {
    id: 1,
    startYear: 1915,
    endYear: 1930,
    title: "Литература",
    events: [
      { id: 1, year: 1916, description: "Франц Кафка пишет «Процесс»" },
      { id: 2, year: 1922, description: "Джеймс Джойс публикует «Улисса»" },
      {
        id: 3,
        year: 1925,
        description: "Фрэнсис Скотт Фицджеральд издает «Великого Гэтсби»",
      },
      { id: 4, year: 1927, description: "Вирджиния Вулф выпускает «На маяк»" },
      {
        id: 5,
        year: 1929,
        description:
          "Эрих Мария Ремарк публикует «На западном фронте без перемен»",
      },
      {
        id: 6,
        year: 1930,
        description: "Уильям Фолкнер издает «Когда я умирала»",
      },
    ],
  },
  {
    id: 2,
    startYear: 1930,
    endYear: 1945,
    title: "Кино",
    events: [
      { id: 1, year: 1931, description: "«Франкенштейн» с Борисом Карлоффом" },
      {
        id: 2,
        year: 1933,
        description:
          "«Кинг Конг» - первый крупный фильм с куклами-аниматрониками",
      },
      {
        id: 3,
        year: 1939,
        description: "«Унесенные ветром» с Вивьен Ли и Кларком Гейблом",
      },
      {
        id: 4,
        year: 1940,
        description: "«Великий диктатор» - сатирический фильм Чарли Чаплина",
      },
      { id: 5, year: 1941, description: "«Гражданин Кейн» Орсона Уэллса" },
      {
        id: 6,
        year: 1942,
        description: "«Касабланка» с Хамфри Богартом и Ингрид Бергман",
      },
    ],
  },
  {
    id: 3,
    startYear: 1945,
    endYear: 1960,
    title: "Музыка",
    events: [
      {
        id: 1,
        year: 1948,
        description: "Изобретение долгоиграющей пластинки (LP)",
      },
      {
        id: 2,
        year: 1952,
        description: "Джон Кейдж исполняет «4′33″» - пьесу молчания",
      },
      {
        id: 3,
        year: 1954,
        description: "Элвис Пресли записывает первый сингл «That's All Right»",
      },
      {
        id: 4,
        year: 1955,
        description:
          "Билли Хейли выпускает «Rock Around the Clock» - начало эры рок-н-ролла",
      },
      { id: 5, year: 1958, description: "The Beatles создаются в Ливерпуле" },
      {
        id: 6,
        year: 1959,
        description: "Майлз Дэвис записывает альбом «Kind of Blue»",
      },
    ],
  },
  {
    id: 4,
    startYear: 1960,
    endYear: 1975,
    title: "Технологии",
    events: [
      {
        id: 1,
        year: 1961,
        description: "Юрий Гагарин - первый человек в космосе",
      },
      { id: 2, year: 1969, description: "Нил Армстронг ступает на Луну" },
      { id: 3, year: 1971, description: "Первый микропроцессор Intel 4004" },
      {
        id: 4,
        year: 1973,
        description: "Первый сотовый телефон Motorola DynaTAC",
      },
      {
        id: 5,
        year: 1974,
        description: "Запуск первого коммерческого спутника связи",
      },
      {
        id: 6,
        year: 1975,
        description: "Создание Microsoft Биллом Гейтсом и Полом Алленом",
      },
    ],
  },
  {
    id: 5,
    startYear: 1975,
    endYear: 1990,
    title: "Искусство",
    events: [
      { id: 1, year: 1976, description: "Открытие Центра Помпиду в Париже" },
      {
        id: 2,
        year: 1982,
        description: "Кристи де Тран создает перформанс «Волки»",
      },
      {
        id: 3,
        year: 1983,
        description:
          "Кит Харинг начинает рисовать граффити в нью-йоркском метро",
      },
      {
        id: 4,
        year: 1985,
        description:
          "Джефф Кунс создает скульптуру «Кролик» из нержавеющей стали",
      },
      {
        id: 5,
        year: 1987,
        description:
          "Дамиан Херст создает работу «Физическая невозможность смерти в сознании живущего»",
      },
      {
        id: 6,
        year: 1989,
        description: "Бэнкси начинает создавать уличные граффити в Бристоле",
      },
    ],
  },
];
