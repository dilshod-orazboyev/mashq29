// 1. Manga ro'yxatini yaratish
const mangas = [
  { id: 1, title: "Naruto", genre: "Action" },
  { id: 2, title: "One Piece", genre: "Adventure" },
  { id: 3, title: "Attack on Titan", genre: "Dark Fantasy" }
];

// 2. Yangi manga qo'shish funksiyasi
function addManga(list, newManga) {
  list.push(newManga);
  return list;
}

// 3. Manga qo'shish va natijani ko'rish
addManga(mangas, { id: 4, title: "Jujutsu Kaisen", genre: "Action" });
console.log("Manga ro'yxati:", mangas);

// 4. Janr bo'yicha filtrlash (Action)
const actionMangas = mangas.filter(m => m.genre === "Action");
console.log("Action janridagilar:", actionMangas);
