// From Uiverse.io by vinodjangid07 - https://uiverse.io/vinodjangid07/tame-eagle-29
// MIT License, Copyright (c) vinodjangid07 (Vinod Jangid)
import React, { useId } from "react";

function MenuToggle({ open, onChange, controls }) {
  const id = useId();

  return (
    <div className="arc-menu-toggle">
      <input
        aria-controls={controls}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        checked={open}
        className="arc-menu-toggle__checkbox"
        id={id}
        onChange={onChange}
        type="checkbox"
      />
      <label className="arc-menu-toggle__label" htmlFor={id} aria-hidden="true">
        <span className="arc-menu-toggle__bar arc-menu-toggle__bar--one" />
        <span className="arc-menu-toggle__bar arc-menu-toggle__bar--two" />
        <span className="arc-menu-toggle__bar arc-menu-toggle__bar--three" />
      </label>
    </div>
  );
}

export default MenuToggle;
