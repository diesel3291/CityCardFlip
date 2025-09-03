from PIL import Image
import os

# Create output directory if it doesn't exist
os.makedirs('images/cards', exist_ok=True)

# Open the source images
city1 = Image.open('images/city1.PNG')
city2 = Image.open('images/city2.PNG')

# Get dimensions
width1, height1 = city1.size
width2, height2 = city2.size

print(f"City1 dimensions: {width1}x{height1}")
print(f"City2 dimensions: {width2}x{height2}")

# For city1.PNG - Vision Challenges (before images)
# The cards appear to be arranged in a 2x2 grid
# Let's calculate approximate positions for each card

# Card dimensions (approximate)
card_width = width1 // 2
card_height = height1 // 2

# Crop coordinates for city1 (Vision Challenges)
cards_city1 = [
    # Top-left: Low Light Vision
    (0, 0, card_width, card_height),
    # Top-right: Strong Reflections  
    (card_width, 0, width1, card_height),
    # Bottom-left: Blue-Violet Light
    (0, card_height, card_width, height1),
    # Bottom-right: Ultraviolet Light
    (card_width, card_height, width1, height1)
]

# Crop and save vision challenge cards
card_names = ['low-light', 'reflections', 'blue-violet', 'ultraviolet']
for i, (coords, name) in enumerate(zip(cards_city1, card_names)):
    cropped = city1.crop(coords)
    # Remove extra whitespace if any
    cropped = cropped.crop(cropped.getbbox())
    cropped.save(f'images/cards/{name}-before.png')
    print(f"Saved {name}-before.png")

# For city2.PNG - Solutions (after images)
# The cards appear to be arranged horizontally
card_width2 = width2 // 4

# Crop coordinates for city2 (Solutions)
cards_city2 = [
    # First card: 30% at Night
    (0, 0, card_width2, height2),
    # Second card: 50% in Daylight
    (card_width2, 0, card_width2 * 2, height2),
    # Third card: 2.5x Against Blue-Violet Light
    (card_width2 * 2, 0, card_width2 * 3, height2),
    # Fourth card: 100% UV Block
    (card_width2 * 3, 0, width2, height2)
]

# Crop and save solution cards
for i, (coords, name) in enumerate(zip(cards_city2, card_names)):
    cropped = city2.crop(coords)
    # Remove extra whitespace if any
    cropped = cropped.crop(cropped.getbbox())
    cropped.save(f'images/cards/{name}-after.png')
    print(f"Saved {name}-after.png")

print("\nAll images cropped successfully!")
