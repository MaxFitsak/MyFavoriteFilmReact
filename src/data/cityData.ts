import type { CityData } from "../types/city";

export const ifCityData: CityData = {
  name: "Івано-Франківськ",
  country: "Україна",
  foundedYear: 1662,
  summary:
    "Івано-Франківськ — місто на заході України, центр Прикарпаття та зручна відправна точка до Карпат.",
  famousLandmark: {
    id: 1,
    title: "Івано-Франківська ратуша",
    description:
      "Єдина в Україні ратуша, збудована в модерністському стилі з елементами конструктивізму, у центрі міста.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/37/Townhall_ivano-frankivsk.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
  },
  otherLandmarks: [
    {
      id: 2,
      title: "Вовчинецькі гори",
      description: "Мальовничий пагорб з оглядовим майданчиком на околиці міста.",
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBMsPH_beGIa2b21FP1Kn332lebQtqN0pUDrGD5Ypx2Q&s=10",
    },
    {
      id: 3,
      title: "Міське озеро",
      description: "Популярна зона відпочинку з набережною, парком і мостом.",
      imageUrl:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/%D0%9C%D1%96%D1%81%D1%8C%D0%BA%D0%B5_%D0%BE%D0%B7%D0%B5%D1%80%D0%BE_%28%D0%86%D0%B2%D0%B0%D0%BD%D0%BE-%D0%A4%D1%80%D0%B0%D0%BD%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%29.jpg/960px-%D0%9C%D1%96%D1%81%D1%8C%D0%BA%D0%B5_%D0%BE%D0%B7%D0%B5%D1%80%D0%BE_%28%D0%86%D0%B2%D0%B0%D0%BD%D0%BE-%D0%A4%D1%80%D0%B0%D0%BD%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%29.jpg?utm_source=uk.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    },
  ],
  photos: [
    {
      id: 1,
      title: "Ратуша в центрі міста",
      imageUrl:
        "https://upload.wikimedia.org/wikipedia/commons/3/37/Townhall_ivano-frankivsk.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    },
    {
      id: 2,
      title: "Вид з Вовчинецьких гір",
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBMsPH_beGIa2b21FP1Kn332lebQtqN0pUDrGD5Ypx2Q&s=10",
    },
    {
      id: 3,
      title: "Міське озеро",
      imageUrl:
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/%D0%9C%D1%96%D1%81%D1%8C%D0%BA%D0%B5_%D0%BE%D0%B7%D0%B5%D1%80%D0%BE_%28%D0%86%D0%B2%D0%B0%D0%BD%D0%BE-%D0%A4%D1%80%D0%B0%D0%BD%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%29.jpg/960px-%D0%9C%D1%96%D1%81%D1%8C%D0%BA%D0%B5_%D0%BE%D0%B7%D0%B5%D1%80%D0%BE_%28%D0%86%D0%B2%D0%B0%D0%BD%D0%BE-%D0%A4%D1%80%D0%B0%D0%BD%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA%29.jpg?utm_source=uk.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    },
  ],
};