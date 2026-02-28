"use strict";

module.exports = function (RED) {
  function nodeDefinition(config) {
    const node = this;
    RED.nodes.createNode(this, config);

    // Зберігаємо налаштування з інтерфейсу
    this.name = config.name;
    this.rules = config.rules || [];
    this.sortEnabled = config.sortEnabled;
    this.sortProperty = config.sortProperty;

    node.on("input", function (msg, send, done) {
      // Перевірка на масив
      if (!Array.isArray(msg.payload)) {
        node.error("Invalid input: msg.payload must be a JSON array", msg);
        if (done) done("Input is not an array");
        return;
      }

      // 1. Створюємо порожні масиви для кожного правила (імітація JOIN)
      const outputArrays = node.rules.map(() => []);

      // 2. Проходимо по масиву (імітація SPLIT та SWITCH)
      msg.payload.forEach((item) => {
        for (let i = 0; i < node.rules.length; i++) {
          let rule = node.rules[i];
          let itemValue = item[rule.property];
          let match = false;

          if (itemValue !== undefined) {
            if (rule.type === "eq" && itemValue == rule.value) match = true;
            else if (rule.type === "neq" && itemValue != rule.value)
              match = true;
            else if (
              rule.type === "gt" &&
              Number(itemValue) > Number(rule.value)
            )
              match = true;
            else if (
              rule.type === "lt" &&
              Number(itemValue) < Number(rule.value)
            )
              match = true;
          }

          if (match) {
            outputArrays[i].push(item);
            break; // Елемент йде тільки в перший вихід, який підійшов
          }
        }
      });

      // 3. Сортування (імітація SORT)
      if (node.sortEnabled && node.sortProperty) {
        outputArrays.forEach((arr) => {
          arr.sort((a, b) => {
            let valA = a[node.sortProperty];
            let valB = b[node.sortProperty];
            if (valA < valB) return -1;
            if (valA > valB) return 1;
            return 0;
          });
        });
      }

      // 4. Відправка результатів
      const msgArray = outputArrays.map((arr) => {
        // Клонуємо msg, щоб не перезаписувати оригінал, і вставляємо відфільтрований масив
        return { ...msg, payload: arr };
      });

      send(msgArray);

      if (done) {
        done();
      }
    });
  }

  RED.nodes.registerType("array-switch", nodeDefinition);
};
