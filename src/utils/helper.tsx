/* eslint-disable security-node/detect-crlf */
/* eslint-disable no-console */
import chalk from "chalk";

export const log = (message: string, data: any = {}, type = "info") => {
  if (type === "info") {
    console.log(chalk.blue(message), data);
  } else if (type === "error") {
    console.log(chalk.red(message), data);
  } else if (type === "success") {
    console.log(chalk.green(message), data);
  } else if (type === "warning") {
    console.log(chalk.yellow(message), data);
  }
};

export const isValidTokenAddress = (address: string) =>
  /^(0x)?[0-9a-fA-F]{40}$/.test(address);

export const isValidURL = (url: string) => {
  const urlPattern = new RegExp(
    // eslint-disable-next-line
    "^(https?:\\/\\/)?" + // protocol
      "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
      "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
      "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
      "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
      "(\\#[-a-z\\d_]*)?$",
    "i",
  ); // fragment locator

  return !!urlPattern.test(url);
};
