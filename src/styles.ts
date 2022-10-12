const theme = {
  backgroundColor: "#f3f3fb",
  textColor: "#2b2b2b",
  primaryColor: "#4370e7",
  secondaryColor: "#23a6d5",
  dimColor: "#8d9bc1",
  correctColor: "#23d5ab",
  wrongColor: "#e73c7e",
  fontSize: "20",
  borderRadius: "10",
  spacingStack: "10",
  spacingInline: "20",
};

const css = `
.controls button {
  font-size: 1.4rem;
  line-height: 1.5;
  min-width: 6rem;
  color: #fff;
  padding: var(--spacingStack) var(--spacingInline);
  background: var(--primaryColor);
  border-radius: var(--borderRadius);
  cursor: pointer;
  transition: all ease-in-out 0.3s;
  font-weight: 600;
  width: 100%;
  border-radius: 0;
}

button.prev {
  background: var(--dimColor);
}

a:hover,
.controls button:hover {
  filter: brightness(1.2);
}

a:active,
.controls button:active {
  filter: brightness(0.8);
}

button.hilfe {
  color: var(--primaryColor);
  background: none;
}

body {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  background-position: 0% 50%;
  /* animation: gradient 15s ease infinite; */
}

.controls {
  display: flex;
}

@keyframes gradient {
  0% {
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.layout {
  min-width: 200px;
  max-width: 340px;
  margin: 1rem auto;
}

.wrapper {
  padding: 0 calc(var(--spacingInline) * 1);
  word-wrap: break-word;
}

.container {
  background-color: var(--backgroundColor);
  overflow: hidden;
  border-radius: var(--borderRadius);
  box-shadow: 0 0.6rem 1rem 0.2rem rgba(0, 0, 0, 0.2);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: calc(var(--spacingStack) * 2);
}

img.picture {
  margin-top: calc(var(--spacingStack) * 2);
}

h1,
h2 {
  color: #fff;
  line-height: 1;
}

h2 {
  font-weight: 400;
}

h3 {
  padding: calc(var(--spacingStack) * 2) 0 0;
}

.subheader {
  margin-bottom: 0.5rem;
}

ul {
  list-style: none;
  margin: var(--spacingStack) 0 calc(var(--spacingStack) * 2);
}

ul li {
  display: block;
  font-size: 1rem;
  padding: 0.4rem 0 0.4rem 1.2rem;
  line-height: 1.2rem;
}

label {
  display: block;
  width: 100%;
  position: relative;
}

input[type='radio'],
input[type='checkbox'] {
  position: absolute;
  opacity: 0;
}

input[type='radio'] + label,
input[type='checkbox'] + label {
  position: relative;
  cursor: pointer;
  padding: 0;
}

input[type='radio'] + label:before,
input[type='checkbox'] + label:before {
  content: '';
  margin-top: 0.1rem;
  margin-right: 0.5rem;
  display: block;
  position: absolute;
  left: -1.5rem;
  width: 1rem;
  height: 1rem;
  background: white;
  border: 2px solid rgba(100, 100, 100, 0.2);
}

input[type='radio'] + label:before {
  border-radius: 100%;
  margin-top: 0.05rem;
}

/* input[type='radio']:hover + label:before,
input[type='checkbox']:hover + label:before {
  background: var(--primaryColor);
} */

input[type='radio']:focus + label:before,
input[type='checkbox']:focus + label:before {
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.12);
}

input[type='radio']:checked + label:before,
input[type='checkbox']:checked + label:before {
  background: var(--primaryColor);
}

.correct > input[type='radio']:checked + label:before,
.correct > input[type='checkbox'] :checked + label:before {
  background: var(--correctColor);
}

.correct label {
  color: var(--correctColor);
}

.wrong > input[type='radio']:checked + label:before,
.wrong > input[type='checkbox'] :checked + label:before {
  background: var(--wrongColor);
}

.wrong label {
  color: var(--wrongColor);
}

input[type='radio']:disabled + label,
input[type='checkbox']:disabled + label {
  color: #b8b8b8;
  cursor: auto;
}

input[type='radio']:disabled + label:before,
input[type='checkbox']:disabled + label:before {
  box-shadow: none;
  background: #ddd;
}

input[type='radio']:checked + label:after,
input[type='checkbox']:checked + label:after {
  margin-top: 0.1rem;
  content: '';
  position: absolute;
  left: -1.2rem;
  top: 0.5rem;
  background: white;
  width: 3px;
  height: 3px;
  box-shadow: 2px 0 0 white, 4px 0 0 white, 4px -2px 0 white, 4px -4px 0 white,
    4px -6px 0 white, 4px -8px 0 white;
  transform: rotate(45deg);
}

select {
  background: none;
  border: 1px solid white;
  color: white;
  font-size: 1.4rem;
  line-height: 1.5;
  padding: var(--spacingInline) / 2;
  margin-right: 0.5rem;
  box-sizing: border-box;
}

option {
  font-size: var(--fontSize);
}
`;
