const theme = [
  'dark', 'light', 'gray'
];
const music = [
  'trance', 'pop', 'rock', 'chillout', 'off'
];
const difficulty = [
  'easy', 'normal', 'hard', 'nightmare'
];

export class Settings {
  constructor() {
    this.defaultSettingsMap = new Map([
      [
        'theme', 'dark'
      ],
      [
        'music', 'trance'
      ],
      [
        'difficulty', 'easy'
      ]
    ]);
    this.userSettingsMap = new Map();
  }

  setSetting(name, value) {
    if (
      (name === 'theme' && theme.includes(value)) ||
      (name === 'music' && music.includes(value)) ||
      (name === 'difficulty' && difficulty.includes(value))
    ) {
      this.userSettingsMap.set(name, value);
    } else {
      throw new Error('Некоректное название или значение');
    }
  }

  settings() {
    return new Map([
      ...this.defaultSettingsMap, ...this.userSettingsMap
    ]);
  }
}