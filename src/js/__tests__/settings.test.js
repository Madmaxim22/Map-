import { Settings } from '../Settings.js';

describe('Settings', () => {
  let settings;

  beforeEach(() => {
    settings = new Settings();
  });

  test('начальные настройки должны соответствовать настройкам по умолчанию', () => {
    const defaultSettings = Array.from(settings.settings().entries());
    expect(defaultSettings).toEqual([
      [
        'theme', 'dark'
      ],
      [
        'music', 'trance'
      ],
      [
        'difficulty', 'easy'
      ],
    ]);
  });

  test.each([
    [
      'theme', 'light'
    ],
    [
      'music', 'trance'
    ],
    [
      'difficulty', 'easy'
    ],
  ])(
    'настройка пользовательских настроек должна переопределять настройки по умолчанию',
    (name, value) => {
      settings.setSetting(name, value);
      const currentSettings = Array.from(settings.settings().entries());
      expect(currentSettings).toContainEqual([
        name, value
      ]);
    }
  );

  test('настройка нескольких пользовательских настроек', () => {
    settings.setSetting('theme', 'gray');
    settings.setSetting('music', 'pop');
    settings.setSetting('difficulty', 'hard');
    const currentSettings = Array.from(settings.settings().entries());
    expect(currentSettings).toEqual([
      [
        'theme', 'gray'
      ],
      [
        'music', 'pop'
      ],
      [
        'difficulty', 'hard'
      ],
    ]);
  });

  test('когда передают некореткные настройки должна выбрасываться ошибка', () => {
    expect(() => {
      settings.setSetting('film', 'comedy');
    }).toThrow('Некоректное название или значение');
  });
});
