// eslint-disable-next-line @typescript-eslint/no-var-requires
const execSync = require('child_process').execSync;
import { config } from 'dotenv';
config();

const frontendPath = '../admin/src/app/core/openapi';
const mobilePath = '../mobile/src/app/core/openapi';

execSync(`rm -rf ${frontendPath}`);
execSync(`rm -rf ${mobilePath}`);

execSync(
  `npx @openapitools/openapi-generator-cli generate -g typescript-angular -i ${process.env.SERVER_URL}/api-json -o ${frontendPath} --additional-properties=usePromises=true --skip-validate-spec`,
  { encoding: 'utf-8' },
);

execSync(
  `npx @openapitools/openapi-generator-cli generate -g typescript-axios -i ${process.env.SERVER_URL}/api-json -o ${mobilePath} --additional-properties=usePromises=true --skip-validate-spec`,
  { encoding: 'utf-8' },
);
