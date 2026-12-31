(function () {
  "use strict";

  var button = document.getElementById("henryNoteFab");
  if (!button) {
    console.error("[draggable-note-fab] #henryNoteFab was not found.");
    return;
  }

  var STORAGE_KEY = "henry_note_fab_pos";
  var MARGIN = 8;
  var dragState = null;
  var position = null;
  var positioned = false;
  var wasDragged = false;
  var suppressTimer = 0;

  button.style.touchAction = "none";
  button.style.userSelect = "none";
  button.style.cursor = "grab";

  function clampPosition(x, y, rect) {
    var maxX = Math.max(MARGIN, window.innerWidth - rect.width - MARGIN);
    var maxY = Math.max(MARGIN, window.innerHeight - rect.height - MARGIN);
    return {
      x: Math.min(Math.max(MARGIN, x), maxX),
      y: Math.min(Math.max(MARGIN, y), maxY)
    };
  }

  function setPosition(x, y, rect) {
    position = clampPosition(x, y, rect);
    positioned = true;
    button.style.left = position.x + "px";
    button.style.top = position.y + "px";
    button.style.right = "auto";
    button.style.bottom = "auto";
  }

  function savePosition() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(position));
    } catch (error) {
      console.error("[draggable-note-fab] Could not save button position.", error);
    }
  }

  function restorePosition() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === null) return;
      var saved = JSON.parse(stored);
      if (!saved || !Number.isFinite(saved.x) || !Number.isFinite(saved.y)) {
        console.warn("[draggable-note-fab] Stored button position is invalid.");
        return;
      }
      setPosition(saved.x, saved.y, button.getBoundingClientRect());
    } catch (error) {
      console.error("[draggable-note-fab] Could not restore button position.", error);
    }
  }

  button.addEventListener("pointerdown", function (event) {
    if (event.isPrimary === false || event.button !== 0) return;
    window.clearTimeout(suppressTimer);
    suppressTimer = 0;
    wasDragged = false;
    var rect = button.getBoundingClientRect();
    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top
    };
    button.style.cursor = "grabbing";
    try {
      button.setPointerCapture(event.pointerId);
    } catch (error) {
      console.warn("[draggable-note-fab] Pointer capture was unavailable.", error);
    }
  });

  button.addEventListener("pointermove", function (event) {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    var dx = event.clientX - dragState.startX;
    var dy = event.clientY - dragState.startY;
    if (!wasDragged && Math.sqrt(dx * dx + dy * dy) < 5) return;
    wasDragged = true;
    var rect = button.getBoundingClientRect();
    setPosition(event.clientX - dragState.offsetX, event.clientY - dragState.offsetY, rect);
  });

  button.addEventListener("pointerup", function (event) {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    dragState = null;
    button.style.cursor = "grab";
    var rect = button.getBoundingClientRect();
    setPosition(position ? position.x : rect.left, position ? position.y : rect.top, rect);
    savePosition();
    if (wasDragged) {
      suppressTimer = window.setTimeout(function () {
        wasDragged = false;
        suppressTimer = 0;
      }, 500);
    }
  });

  button.addEventListener("pointercancel", function (event) {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    dragState = null;
    button.style.cursor = "grab";
    if (wasDragged) savePosition();
    wasDragged = false;
  });

  button.addEventListener("click", function (event) {
    if (!wasDragged) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    wasDragged = false;
    window.clearTimeout(suppressTimer);
    suppressTimer = 0;
  }, { capture: true });

  window.addEventListener("resize", function () {
    if (!positioned || !position) return;
    setPosition(position.x, position.y, button.getBoundingClientRect());
    savePosition();
  });

  restorePosition();
})();
