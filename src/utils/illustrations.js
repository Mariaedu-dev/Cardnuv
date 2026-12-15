export const ILLUSTRATIONS = {
  "cake": {
    "id": "cake",
    "title": "Bolo ilustrado",
    "occasion": "birthday",
    "width": 320,
    "height": 300
  },
  "balloons": {
    "id": "balloons",
    "title": "Balões festivos",
    "occasion": "birthday",
    "width": 320,
    "height": 300
  },
  "flowers": {
    "id": "flowers",
    "title": "Flores delicadas",
    "occasion": "thanks",
    "width": 320,
    "height": 300
  },
  "gift": {
    "id": "gift",
    "title": "Presente com laço",
    "occasion": "thanks",
    "width": 320,
    "height": 300
  },
  "stars": {
    "id": "stars",
    "title": "Estrelas de conquista",
    "occasion": "celebration",
    "width": 320,
    "height": 300
  },
  "trophy": {
    "id": "trophy",
    "title": "Troféu ilustrado",
    "occasion": "celebration",
    "width": 320,
    "height": 300
  },
  "heart": {
    "id": "heart",
    "title": "Coração suave",
    "occasion": "affection",
    "width": 320,
    "height": 300
  },
  "letter": {
    "id": "letter",
    "title": "Carta de carinho",
    "occasion": "affection",
    "width": 320,
    "height": 300
  }
};
export const defaultIllustration = occasion => ({kind: "illustration", id: Object.values(ILLUSTRATIONS).find(i => i.occasion === occasion)?.id || "cake"});
export function imageDetails(image, base = "./") {
 if (image.kind === "none") return null;
 if (image.kind === "cake" || image.kind === "illustration") { const item = ILLUSTRATIONS[image.kind === "cake" ? "cake" : image.id]; return item ? {...item, url: `${base}illustrations/${item.id}.svg`} : null; }
 return image.kind === "upload" ? image : null;
}
