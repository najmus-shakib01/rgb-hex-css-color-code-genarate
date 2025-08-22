//rgb color code
const generateRGBcolorCode = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return { r, g, b, rgb: `rgb(${r},${g},${b})` };
}

//hex color code 
const rgbToHex = (r, g, b) => {
    const toHex = (c) => {
        const hex = c.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

//color code update
const updateColor = () => {
    const { r, g, b, rgb } = generateRGBcolorCode();
    const hex = rgbToHex(r, g, b);

    const colorBox = document.getElementById("colorBox");
    const colorCode = document.getElementById("colorCode");

    colorBox.style.backgroundColor = rgb;
    colorCode.innerHTML = `<br> <strong>RGB : </strong> ${rgb} <br/><br/> <strong>HEX : </strong> ${hex}`;
    colorCode.setAttribute('data-hex', hex); // hex save kore raklam copy korar jonno
}

// color code copy
const copycolorCode = () => {
    const hexCode = document.getElementById('colorCode').getAttribute('data-hex');

    navigator.clipboard.writeText(hexCode)
        .then(() => {
            alert('Color Code Copy Successfully!');
        })
        .catch((err) => {
            console.error("Failed To Copy : ", err);
        });
}

// button e click korle color code copy hobe
document.getElementById("copyColorBtn").addEventListener("click", copycolorCode);

//show a color automatically & page load
// window.addEventListener('load', updateColor);