import config from "../config/envConfig";
import fs from "fs";
import path from "path";
import hbs from "handlebars";
import emailFooter from "../assets/emailFooter";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface MailTemplateParams extends Record<string, any> {
  fileName: string;
}

export const mailTemplate = ({ fileName, ...rest }: MailTemplateParams): string => {
  // const filePath = path.resolve(__dirname, `../assets/emailTemplates/${fileName}.html`);
  const filePath = path.resolve(process.cwd(), `templates/email/${fileName}.hbs`);

  console.log("dir", filePath);
  const file = fs.readFileSync(filePath, "utf8");

  const template = hbs.compile(file, { strict: false });
  return template({
    ...rest,
    WEBSITE_URL: config.FRONTEND_URL,
    LOGO_URL: `${config.FRONTEND_URL}/photos/logo_light.webp`,
    CUSTOMER_CARE_EMAIL: config.CUSTOMER_CARE_EMAIL,
    FOOTER: emailFooter,
  });
};
