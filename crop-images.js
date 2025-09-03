const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Create output directory if it doesn't exist
const outputDir = path.join(__dirname, 'images', 'cards');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

async function cropImages() {
    try {
        // Get metadata for both images
        const city1Metadata = await sharp('images/city1.PNG').metadata();
        const city2Metadata = await sharp('images/city2.PNG').metadata();
        
        console.log(`City1 dimensions: ${city1Metadata.width}x${city1Metadata.height}`);
        console.log(`City2 dimensions: ${city2Metadata.width}x${city2Metadata.height}`);
        
        // For city1.PNG - Vision Challenges (before images)
        // Cards are in a 2x2 grid
        const cardWidth1 = Math.floor(city1Metadata.width / 2);
        const cardHeight1 = Math.floor(city1Metadata.height / 2);
        
        const cardsCity1 = [
            { name: 'low-light', left: 0, top: 0 },
            { name: 'reflections', left: cardWidth1, top: 0 },
            { name: 'blue-violet', left: 0, top: cardHeight1 },
            { name: 'ultraviolet', left: cardWidth1, top: cardHeight1 }
        ];
        
        // Crop vision challenge cards
        for (const card of cardsCity1) {
            await sharp('images/city1.PNG')
                .extract({
                    left: card.left,
                    top: card.top,
                    width: cardWidth1,
                    height: cardHeight1
                })
                .trim() // Remove extra whitespace
                .toFile(path.join(outputDir, `${card.name}-before.png`));
            console.log(`Saved ${card.name}-before.png`);
        }
        
        // For city2.PNG - Solutions (after images)
        // Cards are arranged horizontally
        const cardWidth2 = Math.floor(city2Metadata.width / 4);
        
        const cardsCity2 = [
            { name: 'low-light', left: 0 },
            { name: 'reflections', left: cardWidth2 },
            { name: 'blue-violet', left: cardWidth2 * 2 },
            { name: 'ultraviolet', left: cardWidth2 * 3 }
        ];
        
        // Crop solution cards
        for (const card of cardsCity2) {
            await sharp('images/city2.PNG')
                .extract({
                    left: card.left,
                    top: 0,
                    width: cardWidth2,
                    height: city2Metadata.height
                })
                .trim() // Remove extra whitespace
                .toFile(path.join(outputDir, `${card.name}-after.png`));
            console.log(`Saved ${card.name}-after.png`);
        }
        
        console.log('\nAll images cropped successfully!');
        
    } catch (error) {
        console.error('Error cropping images:', error);
    }
}

cropImages();
