import { GoogleGenAI } from "@google/genai";
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();



async function preprocessImage(inputPath, outputPath) {
    try {
        const dir = path.dirname(outputPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        await sharp(inputPath)
            .resize(512, 512, {
                fit: 'contain',
                background: { r: 255, g: 255, b: 255 }
            })
            .normalize()
            .modulate({
                brightness: 1.1,
                saturation: 1.2,
                hue: 0
            })
            .sharpen({
                sigma: 1,
                m1: 0.5,
                m2: 0.3
            })
            .median(1)
            .linear(1.1, -(5 / 255))
            .jpeg({
                quality: 85,
                chromaSubsampling: '4:4:4'
            })
            .toFile(outputPath);

        console.log(`Successfully processed: ${path.basename(inputPath)}`);
    } catch (error) {
        console.error(`Error processing ${inputPath}:`, error);
    }
}

async function processAllImages() {
    const imagesDir = './images';
    const processedDir = './processed';

    [imagesDir, processedDir].forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });

    const files = fs.readdirSync(imagesDir);

    await Promise.all(
        files.map(file => {
            const inputPath = path.join(imagesDir, file);
            const outputPath = path.join(processedDir, `${path.parse(file).name}.jpg`);
            return preprocessImage(inputPath, outputPath);
        })
    );
}

async function analyzeImageBuffer(imageBuffer) {
    let tempInputPath = null;
    let tempOutputPath = null;
    const prompt = `
You are a professional real estate marketing assistant.
Your task is to analyze the provided property image and generate a refined, visually detailed, and compelling short description of the property.

Guidelines:
- Limit the output in a very detailed to the point 2 to 3 sentences.
- Describe only what can be visually inferred from the image.
- Use polished, brochure-style language that highlights key features, design, and ambiance.
- Mention specific visible attributes (e.g., natural lighting, materials, furnishings, colors, view, spatial layout).
- Maintain a sophisticated and professional tone suitable for premium real estate listings.
- Do NOT include emojis, hashtags, or pricing details.
- Keep grammar, flow, and word choice natural and elegant.

Here are a few examples for reference:

---

Example 1:
Input: [A spacious modern living room with floor-to-ceiling windows, light wood flooring, and city skyline view.]
Output: "An expansive contemporary living space featuring floor-to-ceiling glass panels, warm oak flooring, and an uninterrupted view of the city skyline."

---

Example 2:
Input: [A villa with a landscaped garden, outdoor pool, and modern architecture.]
Output: "A luxurious villa that blends sleek modern architecture with tranquil green landscaping, complete with a private pool and open-air lounging area."

---

Example 3:
Input: [A cozy studio apartment with minimalist furnishings and natural sunlight streaming through large windows.]
Output: "A thoughtfully designed studio apartment showcasing minimalist interiors, soft neutral tones, and abundant natural light through broad glass windows."

---

Example 4:
Input: [A high-end kitchen with marble countertops, pendant lighting, and built-in appliances.]
Output: "A sophisticated kitchen featuring polished marble countertops, elegant pendant lighting, and state-of-the-art built-in appliances."

---

Now, analyze the following property image and generate one professional, concise, and visually grounded description that matches the above style and tone.
`
    try {
        console.log('Starting image analysis...');
        const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

        // Create temporary directories
        const tempDir = path.join(process.cwd(), 'temp');
        console.log('Creating temp directory at:', tempDir);

        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }

        // Create temporary file paths
        tempInputPath = path.join(tempDir, `input-${Date.now()}.jpg`);
        tempOutputPath = path.join(tempDir, `processed-${Date.now()}.jpg`);

        console.log('Writing input file to:', tempInputPath);
        await fs.promises.writeFile(tempInputPath, imageBuffer);

        // Preprocess the image
        await preprocessImage(tempInputPath, tempOutputPath);

        // Verify the processed file exists
        if (!fs.existsSync(tempOutputPath)) {
            throw new Error('Processed image file was not created');
        }

        // Read the processed image
        const base64ImageFile = fs.readFileSync(tempOutputPath, { encoding: 'base64' });

        // Generate content using Gemini AI
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: [
                {
                    inlineData: {
                        mimeType: 'image/jpeg',
                        data: base64ImageFile,
                    },
                },
                { text: prompt }
            ],
        });


        const description = result.text;
        console.log('Generated description:', description);

        return description;
    } catch (error) {
        console.error('Error in analyzeImageBuffer:', error);
        throw error;
    } finally {
        try {
            if (tempInputPath && fs.existsSync(tempInputPath)) {
                fs.unlinkSync(tempInputPath);
                // console.log('Cleaned up input file');
            }
            if (tempOutputPath && fs.existsSync(tempOutputPath)) {
                fs.unlinkSync(tempOutputPath);
                // console.log('Cleaned up output file');
            }
        } catch (cleanupError) {
            console.error('Error during cleanup:', cleanupError);
        }
    }
}

export { analyzeImageBuffer };