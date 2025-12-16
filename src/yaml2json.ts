import fs from "node:fs/promises";
import path from "node:path";
import yaml from "js-yaml";

console.log("DIR", import.meta.dirname);

const YAML_FOLDER = path.join(import.meta.dirname, "yaml");
const JSON_FOLDER = path.join(import.meta.dirname, "json");
const JSON_FILE_PATH = path.join(JSON_FOLDER, "surfaces.json");

async function main() {
  console.log("[yaml2json][INFO] Combining YAML file(s) to JSON...");

  const output: { [key: string]: string } = {};
  
  try {
    const yamlList = await getYamlList(YAML_FOLDER);

    for(const yamlFile of yamlList) {
      const fileKey = path.parse(yamlFile).name;
      const filePath = path.join(YAML_FOLDER, yamlFile);
      const fileContents = await fs.readFile(filePath, "utf-8");

      output[fileKey] = yaml.load(fileContents) as string;
    }

    const jsonOutput = JSON.stringify(output, null, 2);
    await fs.mkdir(JSON_FOLDER, { recursive: true });
    await fs.writeFile(JSON_FILE_PATH, jsonOutput, "utf-8");

    console.log("[yaml2json][SUCCESS] Combined YAML file(s) to JSON.");
  }
  catch(err) {
    console.log("[yaml2json][ERROR] Error while attempting to convert YAML to JSON:", err);
  }
}

main();

/**********
| HELPERS |
**********/

async function getYamlList(dir: string) {
  const fileList = await fs.readdir(dir);

  return fileList.filter((fileName: string) => fileName.endsWith(".yaml") || fileName.endsWith(".yml"));
}
