const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");
  });
});

document.addEventListener("click", (event) => {
  const clickedInsideHeader = event.target.closest(".site-header");
  if (!clickedInsideHeader && siteNav.classList.contains("is-open")) {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");
  }
});

const timetableTabs = document.querySelector(".timetable-tabs");
const timetableGrid = document.querySelector("#timetable-grid");
const timetableTermNote = document.querySelector("#timetable-term-note");

const categoryClass = {
  "LBEEP必修": "required",
  "法律・政治": "law",
  "経済・経営": "econ",
  "教養・語学": "general",
  "ゼミ": "seminar",
};

const timetableTerms = {
  "1春": {
    note: "1年春は、LBEEPに慣れる学期です。導入演習Ⅰ・Ⅱや課題発見の手法を通じて、考える・伝える・議論する土台を作ります。",
    classes: [
      ["月", 2, "自立英語", "教養・語学"],
      ["月", 3, "線形代数Ⅰ", "教養・語学"],
      ["火", 2, "課題発見の手法", "LBEEP必修"],
      ["火", 3, "法学入門", "法律・政治"],
      ["火", 4, "英語プレゼンテーション", "教養・語学"],
      ["火", 5, "経営者から学ぶリーダーシップと経営理論", "経済・経営"],
      ["水", 4, "導入演習Ⅰ", "LBEEP必修"],
      ["水", 5, "導入演習Ⅱ", "LBEEP必修"],
      ["水", 7, "経済Ⅰ", "経済・経営"],
      ["木", 2, "社会の制度を考える", "法律・政治"],
      ["木", 3, "コンピューターリテラシー", "経済・経営"],
      ["木", 4, "ミクロ経済学入門", "経済・経営"],
      ["木", 5, "基礎演習", "教養・語学"],
      ["金", 2, "ポリティカル・エコノミー入門", "法律・政治"],
    ],
  },
  "1秋": {
    note: "1年秋は、課題分析の手法を中心に、経済・経営系や政治・制度系へ学びを広げる学期です。",
    classes: [
      ["月", 2, "英語LR", "教養・語学"],
      ["月", 6, "海洋工学と社会", "教養・語学"],
      ["火", 2, "課題分析の手法", "LBEEP必修"],
      ["火", 3, "特別支援教育入門", "教養・語学"],
      ["火", 4, "英語ライティング", "教養・語学"],
      ["火", 5, "ベンチャーから学ぶマネジメント", "経済・経営"],
      ["水", 2, "Principles of Economics", "経済・経営"],
      ["水", 4, "マクロ経済学入門", "経済・経営"],
      ["水", 7, "経済Ⅱ", "経済・経営"],
      ["木", 1, "Basics of Business Accounting", "経済・経営"],
      ["木", 3, "データ解析", "経済・経営"],
      ["木", 4, "現代政治", "法律・政治"],
      ["金", 1, "経済史入門", "経済・経営"],
      ["金", 2, "関税政策と税関行政", "法律・政治"],
    ],
  },
  "2春": {
    note: "2年春は、法律科目と経済専門科目が一気に増える学期です。民法・労働法・経済法・刑事法などに触れながら、経済原論・経済政策・ファイナンスなども並行して学びます。",
    classes: [
      ["月", 2, "社会科学概論A", "教養・語学"],
      ["月", 5, "銀行論〈横浜銀行連携講座〉", "経済・経営"],
      ["火", 2, "民法〈親族・相続〉", "法律・政治"],
      ["火", 3, "現代経済システムⅠ", "経済・経営"],
      ["火", 4, "English for Economics and Business", "教養・語学"],
      ["水", 2, "労働法", "法律・政治"],
      ["水", 3, "経済原論1,2", "経済・経営"],
      ["水", 4, "経済原論1,2", "経済・経営"],
      ["木", 2, "経済法", "法律・政治"],
      ["木", 3, "現代経済システムⅠ", "経済・経営"],
      ["木", 4, "刑事法", "法律・政治"],
      ["金", 2, "ファイナンス", "経済・経営"],
      ["金", 3, "経済政策1,2", "経済・経営"],
      ["金", 4, "経済政策1,2", "経済・経営"],
    ],
  },
  "2秋": {
    note: "2年秋は、法律科目の密度がかなり高くなる学期です。民法・憲法・有価証券法・民事訴訟法などを学びながら、マクロ経済学・会計・ファイナンスなどの経済・経営系科目も履修します。",
    classes: [
      ["月", 3, "経営者が語るこれからの企業戦略・イノベーションと若者への期待", "経済・経営"],
      ["月", 5, "コーポレート・ファイナンス", "経済・経営"],
      ["火", 2, "民法〈総則・物権〉", "法律・政治"],
      ["火", 3, "有価証券法", "法律・政治"],
      ["火", 4, "English for Academic Purposes（EAP）", "教養・語学"],
      ["水", 2, "地域イノベーション政策", "法律・政治"],
      ["水", 3, "憲法Ⅰ", "法律・政治"],
      ["水", 4, "憲法Ⅱ", "法律・政治"],
      ["木", 2, "原価会計論", "経済・経営"],
      ["木", 3, "マクロ経済学1", "経済・経営"],
      ["木", 3, "マクロ経済学2", "経済・経営"],
      ["木", 4, "マクロ経済学1", "経済・経営"],
      ["木", 4, "マクロ経済学2", "経済・経営"],
      ["金", 2, "会計実務入門", "経済・経営"],
      ["金", 4, "民事訴訟法", "法律・政治"],
    ],
  },
  "3春": {
    note: "3春の時間割は準備中です。ゼミや専門科目が本格化し、自分の関心に合わせた履修が増えていく時期です。",
    preparing: true,
    classes: [],
  },
  "3秋": {
    note: "3年秋は、産学官連携演習Ⅰが入り、LBEEPの実践的な学びが本格化する学期です。国際法・知的財産法・現代公共政策などの法律・政策系科目に加えて、環境経済や農業政策など、社会課題に近い経済系科目も学びます。",
    classes: [
      ["火", 1, "身の回りの科学", "教養・語学"],
      ["火", 4, "学校教育と子どもの発達・教師の成長", "教養・語学"],
      ["水", 2, "国際法", "法律・政治"],
      ["水", 3, "知的財産法", "法律・政治"],
      ["水", 4, "産学官連携演習Ⅰ", "LBEEP必修"],
      ["水", 5, "産学官連携演習Ⅰ", "LBEEP必修"],
      ["木", 2, "現代公共政策", "法律・政治"],
      ["木", 3, "国際環境経済論", "経済・経営"],
      ["木", 5, "ゼミナールⅠ", "ゼミ"],
      ["金", 3, "中級比較農業政策", "経済・経営"],
      ["金", 4, "中級比較農業政策", "経済・経営"],
    ],
  },
  "4春": {
    note: "4年春は、授業数が絞られ、ゼミ・卒論・就活に時間を使いやすくなる学期です。法律系のゼミや社会保障法を履修しながら、経済史や経済と倫理など、経済学部らしい科目も学びます。",
    classes: [
      ["火", 4, "立法政策と法ゼミ", "ゼミ"],
      ["木", 2, "経済史Ⅰ", "経済・経営"],
      ["金", 3, "社会保障法", "法律・政治"],
      ["金", 4, "経済と倫理", "経済・経営"],
    ],
  },
};

function createClassCard(name, category) {
  const card = document.createElement("div");
  card.className = `timetable-class is-${categoryClass[category] || "general"}`;

  const label = document.createElement("span");
  label.textContent = category;

  const title = document.createElement("strong");
  title.textContent = name;

  card.append(label, title);
  return card;
}

function renderTimetable(term) {
  if (!timetableGrid || !timetableTermNote) return;

  const termData = timetableTerms[term];
  const days = ["月", "火", "水", "木", "金"];
  const periods = [1, 2, 3, 4, 5, 6, 7];
  const bySlot = new Map();

  timetableTermNote.textContent = termData.note;
  timetableGrid.innerHTML = "";
  timetableGrid.classList.toggle("is-preparing", Boolean(termData.preparing));

  if (termData.preparing) {
    const preparing = document.createElement("div");
    preparing.className = "timetable-preparing";
    preparing.textContent = termData.note;
    timetableGrid.append(preparing);
    return;
  }

  termData.classes.forEach(([day, period, name, category]) => {
    const key = `${day}-${period}`;
    if (!bySlot.has(key)) bySlot.set(key, []);
    bySlot.get(key).push({ name, category });
  });

  const corner = document.createElement("div");
  corner.className = "timetable-head timetable-corner";
  corner.textContent = "時限";
  timetableGrid.append(corner);

  days.forEach((day) => {
    const head = document.createElement("div");
    head.className = "timetable-head";
    head.textContent = `${day}曜`;
    timetableGrid.append(head);
  });

  periods.forEach((period) => {
    const periodCell = document.createElement("div");
    periodCell.className = "timetable-period";
    periodCell.textContent = `${period}限`;
    timetableGrid.append(periodCell);

    days.forEach((day) => {
      const cell = document.createElement("div");
      const slotClasses = bySlot.get(`${day}-${period}`) || [];
      cell.className = `timetable-cell${slotClasses.length ? " has-class" : ""}`;
      if (!slotClasses.length) {
        cell.textContent = "空き";
      } else {
        slotClasses.forEach(({ name, category }) => {
          cell.append(createClassCard(name, category));
        });
      }
      timetableGrid.append(cell);
    });
  });
}

function setActiveTerm(term) {
  document.querySelectorAll(".timetable-tab").forEach((button) => {
    const isActive = button.dataset.term === term;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
  renderTimetable(term);
}

if (timetableTabs && timetableGrid) {
  Object.keys(timetableTerms).forEach((term) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "timetable-tab";
    button.dataset.term = term;
    button.setAttribute("role", "tab");
    button.textContent = term;
    button.addEventListener("click", () => setActiveTerm(term));
    timetableTabs.append(button);
  });

  setActiveTerm("1春");
}
