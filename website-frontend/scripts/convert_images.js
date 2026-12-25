import sharp from 'sharp';

const images = [
    {
        in: 'C:\\Users\\Shree\\.gemini\\antigravity-ide\\brain\\807a2603-8c7b-4bf9-9b4f-63950a4e8cea\\psoriasis_dark_1783943442874.png',
        out: 'd:\\A_Rahul\\project\\working\\completed\\kanishkh\\Frontend\\website-frontend\\src\\assets\\img\\blog\\psoriasis_remedies.webp'
    },
    {
        in: 'C:\\Users\\Shree\\.gemini\\antigravity-ide\\brain\\807a2603-8c7b-4bf9-9b4f-63950a4e8cea\\diabetes_dark_1783943459807.png',
        out: 'd:\\A_Rahul\\project\\working\\completed\\kanishkh\\Frontend\\website-frontend\\src\\assets\\img\\blog\\diabetes_management.webp'
    },
    {
        in: 'C:\\Users\\Shree\\.gemini\\antigravity-ide\\brain\\807a2603-8c7b-4bf9-9b4f-63950a4e8cea\\cervical_dark_1783943476556.png',
        out: 'd:\\A_Rahul\\project\\working\\completed\\kanishkh\\Frontend\\website-frontend\\src\\assets\\img\\blog\\cervical_spondylosis_exercises.webp'
    }
];

Promise.all(images.map(img => 
    sharp(img.in)
        .webp()
        .toFile(img.out)
)).then(() => {
    console.log("Conversion complete for dark images!");
}).catch(err => {
    console.error("Error during conversion:", err);
});
