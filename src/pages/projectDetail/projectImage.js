// Loads an image from src/assets/images/projects/ by filename.
// Returns null (instead of crashing the page) if the file doesn't exist yet.
export default function projectImage(fileName) {
  if (!fileName) return null;
  try {
    return require(`../../assets/images/projects/${fileName}`);
  } catch (e) {
    console.warn(`Project image not found: src/assets/images/projects/${fileName}`);
    return null;
  }
}
