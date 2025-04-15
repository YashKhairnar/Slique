import React from 'react';

const DeleteButton = ({ width = 90, height = 90, ...props }) => (
  <svg
  width={20} // Set the width of the SVG (adjust as needed)
  height={20} // Set the height of the SVG (adjust as needed)
  color="red"
    viewBox="0 0 90 90"
    fill="none"
    {...props}
  >
    <rect width="90" height="90" fill="url(#pattern0_790_127)" />
    <defs>
      <pattern id="pattern0_790_127" patternContentUnits="objectBoundingBox" width="1" height="1">
        <use href="#image0_790_127" transform="scale(0.0111111)" />
      </pattern>
      <image
        id="image0_790_127"
        width={width}
        height={height}
        href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABaCAYAAAA4qEECAAAACXBIWXMAAAsTAAALEwEAmpwYAAAB+ElEQVR4nO2WwWqTQRSFry5q9Q2KhcJM3ASkzO3GnS9U+ygFtWKeSHHVrt0IgqhzQ6sU3abM2k1KY85N+n1wlvnD//2HM2MGAAAAAAAAy/Hl5cFueDmNVn+E18Wt0ur38dvxjCX/7v4SXt7cWvC/wl+r3yM1C7MH3evVXUX3Vn+NZ9m28O1o70lv5d14sTu30HNmfPjeytnXF/uPZaK715laRKxP+EwieWH2MFr9qxYQ60qrf8Y7I9q3VPQ9nI73pmIcEN3L21XcFCJputfLceWUHoYAAAAA60d9DYv/FMuGWkggWi+LRrteJNPhOWLZUAsJROtl0WjXi2Q6PEcsG2ohgWi9LBrtepFMh+eIZUMtJBCtl0WjXS+S6fAcsWyohQSi9bJotOtFMh2eI5YNtZBAtF4WjXa9SKbDc8SyoRYSiNbLotGuF8l0eI5YNtRCAtF6WTTa9SKZDs8Ry4ZaSCBaL4tGu14k0+E5YtlQCwlE62XRaNeLZDo8RywbaiGBaL0sGu16kUyH54hlQy0kEK2XRaNdL3IDp6Ncq6XEitNb+W3Z6K1+2kLRHy0b/aicqMXEijNv9diy8XkyeRReL9RyYmUp54vpdMcyMn8+2d8O2eV8fvjsqWVmNPtnq6/Gvm3WAVmuu5cPYy7SNhkAAAAAAAAAwHJwA8bgG/naUyzUAAAAAElFTkSuQmCC"
      />
    </defs>
  </svg>
);

export default DeleteButton;
