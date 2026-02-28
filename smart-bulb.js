module.exports = function (RED) {
  function SmartBulbNode(config) {
    RED.nodes.createNode(this, config);
    var node = this;

    var ui = undefined;
    try {
      ui = RED.require("node-red-dashboard")(RED);
    } catch (e) {
      return;
    }

    if (ui) {
      let colorOn = config.colorOn || "#00FF00";
      let colorOff = config.colorOff || "#444444";
      let glow = config.glowIntensity || 20;
      let shape = config.shape || "classic";

      let svgContent = "";
      if (shape === "classic") {
        svgContent = `
                <circle cx="50" cy="50" r="40" 
                    ng-attr-fill="{{ (msg.payload == true || msg.payload == 'true' || msg.payload == 1 || msg.payload == 'on') ? '${colorOn}' : '${colorOff}' }}" 
                    ng-style="(msg.payload == true || msg.payload == 'true' || msg.payload == 1 || msg.payload == 'on') ? {'filter': 'drop-shadow(0px 0px ${glow}px ${colorOn})'} : {'filter': 'none'}" 
                    style="transition: all 0.4s ease-in-out;" />
                <path d="M 35 85 L 65 85 L 60 115 L 40 115 Z" fill="#7f8c8d" />
                <rect x="42" y="115" width="16" height="5" fill="#bdc3c7" />`;
      } else if (shape === "neon") {
        svgContent = `
                <rect x="20" y="20" width="60" height="60" rx="10" fill="none" 
                    ng-attr-stroke="{{ (msg.payload == true || msg.payload == 'true' || msg.payload == 1 || msg.payload == 'on') ? '${colorOn}' : '${colorOff}' }}" 
                    stroke-width="8" 
                    ng-style="(msg.payload == true || msg.payload == 'true' || msg.payload == 1 || msg.payload == 'on') ? {'filter': 'drop-shadow(0px 0px ${glow}px ${colorOn})'} : {'filter': 'none'}" 
                    style="transition: all 0.4s ease-in-out;" />
                <path d="M 40 80 L 60 80 L 55 110 L 45 110 Z" fill="#7f8c8d" />`;
      } else if (shape === "led") {
        svgContent = `
                <rect x="30" y="10" width="40" height="80" rx="20" 
                    ng-attr-fill="{{ (msg.payload == true || msg.payload == 'true' || msg.payload == 1 || msg.payload == 'on') ? '${colorOn}' : '${colorOff}' }}" 
                    ng-style="(msg.payload == true || msg.payload == 'true' || msg.payload == 1 || msg.payload == 'on') ? {'filter': 'drop-shadow(0px 0px ${glow}px ${colorOn})'} : {'filter': 'none'}" 
                    style="transition: all 0.4s ease-in-out;" />
                <rect x="35" y="90" width="30" height="25" rx="3" fill="#95a5a6" />`;
      }

      var html = `
                <div style="display: flex; justify-content: center; align-items: center; width: 100%; height: 100%; overflow: hidden; box-sizing: border-box;">
                    <svg viewBox="-20 -20 140 160" width="100%" height="100%" style="max-width: 100%; max-height: 100%; overflow: visible;">
                        ${svgContent}
                    </svg>
                </div>
            `;

      var done = ui.addWidget({
        node: node,
        width: config.width || 0,
        height: config.height || 0,
        format: html,
        templateScope: "local",
        group: config.group,
        order: config.order || 0,
        emitOnlyNewValues: false,
        forwardInputMessages: false,
        storeFrontEndInputAsState: true,
      });

      node.on("input", function (msg) {
        let isOn =
          msg.payload == true ||
          msg.payload == "true" ||
          msg.payload == 1 ||
          msg.payload == "on";
        node.status({
          fill: isOn ? "green" : "grey",
          shape: isOn ? "dot" : "text",
          text: isOn ? "ON" : "OFF",
        });
      });

      node.on("close", function () {
        if (done) {
          done();
        }
      });
    }
  }
  RED.nodes.registerType("smart-bulb", SmartBulbNode);
};
