export type CoffeeId = "mist" | "ember" | "canopy";

export type CoffeeProfile = {
  readonly id: CoffeeId;
  readonly index: string;
  readonly name: string;
  readonly englishName: string;
  readonly line: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly layers: readonly {
    readonly label: string;
    readonly value: string;
  }[];
};

export type QuizOption = {
  readonly label: string;
  readonly note: string;
  readonly scores: Readonly<Record<CoffeeId, number>>;
};

export type QuizQuestion = {
  readonly eyebrow: string;
  readonly title: string;
  readonly options: readonly QuizOption[];
};

export const coffeeProfiles: readonly CoffeeProfile[] = [
  {
    id: "mist",
    index: "01",
    name: "雾屿拿铁",
    englishName: "MIST ISLE",
    line: "柔和、清凉，像雨停后的第一口空气。",
    description:
      "以丝滑乳感承接明亮果香，适合偏爱安静层次和清爽收尾的人。",
    tags: ["白花", "青柑", "丝滑"],
    layers: [
      { label: "豆种", value: "云南高海拔阿拉比卡概念拼配" },
      { label: "处理", value: "水洗风味方向" },
      { label: "香气", value: "白花、青柑皮" },
      { label: "口感", value: "轻盈乳感、干净酸质" },
      { label: "余韵", value: "短而清凉" },
    ],
  },
  {
    id: "ember",
    index: "02",
    name: "赤雨摩卡",
    englishName: "EMBER RAIN",
    line: "深甜、温暖，带着雨林土壤的厚度。",
    description:
      "可可与烘烤坚果构成主轴，适合寻找浓郁、包裹感和漫长余韵的人。",
    tags: ["黑可可", "榛果", "焦糖"],
    layers: [
      { label: "豆种", value: "云南中深烘焙概念拼配" },
      { label: "处理", value: "蜜处理风味方向" },
      { label: "香气", value: "黑可可、烤榛果" },
      { label: "口感", value: "饱满、低酸、浓稠" },
      { label: "余韵", value: "焦糖般漫长" },
    ],
  },
  {
    id: "canopy",
    index: "03",
    name: "天幕冷萃",
    englishName: "CANOPY COLD BREW",
    line: "明亮、野性，把果实感留在舌尖。",
    description:
      "热带水果与发酵甜感更突出，适合偏爱冒险、复杂香气和轻盈酒感的人。",
    tags: ["红果", "百香果", "可可碎"],
    layers: [
      { label: "豆种", value: "云南单一产区概念批次" },
      { label: "处理", value: "厌氧日晒风味方向" },
      { label: "香气", value: "红果、百香果" },
      { label: "口感", value: "多汁、轻微发酵甜" },
      { label: "余韵", value: "可可碎与果酒感" },
    ],
  },
] as const;

export const quizQuestions: readonly QuizQuestion[] = [
  {
    eyebrow: "第一幕 / 气候",
    title: "推开门时，你想遇见哪一种天气？",
    options: [
      {
        label: "薄雾刚散",
        note: "清爽、克制、空气感",
        scores: { mist: 3, ember: 0, canopy: 1 },
      },
      {
        label: "暖雨正落",
        note: "包裹、深甜、安定感",
        scores: { mist: 0, ember: 3, canopy: 1 },
      },
      {
        label: "雷雨将至",
        note: "明亮、野性、未知感",
        scores: { mist: 0, ember: 1, canopy: 3 },
      },
    ],
  },
  {
    eyebrow: "第二幕 / 质地",
    title: "你希望这一杯在口中留下什么触感？",
    options: [
      {
        label: "像丝绸",
        note: "圆润但不沉重",
        scores: { mist: 3, ember: 1, canopy: 0 },
      },
      {
        label: "像黑曜石",
        note: "厚实、有重量",
        scores: { mist: 0, ember: 3, canopy: 1 },
      },
      {
        label: "像溪流",
        note: "轻盈而有变化",
        scores: { mist: 1, ember: 0, canopy: 3 },
      },
    ],
  },
  {
    eyebrow: "第三幕 / 余韵",
    title: "最后，你愿意把哪一种味道带走？",
    options: [
      {
        label: "花与青柑",
        note: "干净、微凉",
        scores: { mist: 3, ember: 0, canopy: 1 },
      },
      {
        label: "可可与焦糖",
        note: "深甜、漫长",
        scores: { mist: 0, ember: 3, canopy: 1 },
      },
      {
        label: "红果与果酒",
        note: "复杂、鲜活",
        scores: { mist: 1, ember: 0, canopy: 3 },
      },
    ],
  },
] as const;

export function findCoffee(id: CoffeeId): CoffeeProfile {
  const profile = coffeeProfiles.find((coffee) => coffee.id === id);
  if (!profile) {
    throw new Error(`Unknown coffee profile: ${id}`);
  }
  return profile;
}

export function recommendCoffee(optionIndexes: readonly number[]): CoffeeProfile {
  if (optionIndexes.length !== quizQuestions.length) {
    throw new Error("A recommendation requires one answer per question.");
  }

  const scores: Record<CoffeeId, number> = { mist: 0, ember: 0, canopy: 0 };
  quizQuestions.forEach((question, questionIndex) => {
    const optionIndex = optionIndexes[questionIndex];
    if (optionIndex === undefined) {
      throw new Error(`Missing answer for question ${questionIndex + 1}.`);
    }
    const option = question.options[optionIndex];
    if (!option) {
      throw new Error(`Invalid answer for question ${questionIndex + 1}.`);
    }
    coffeeProfiles.forEach(({ id }) => {
      scores[id] += option.scores[id];
    });
  });

  return coffeeProfiles.reduce((best, candidate) =>
    scores[candidate.id] > scores[best.id] ? candidate : best,
  );
}
