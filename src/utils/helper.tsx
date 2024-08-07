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

export const isValidURL = (str: string) => {
  const pattern =
    /^(https?:\/\/)?((([a-z\d]([a-z\d-]*[a-z\d])*)\.?)+[a-z]{2,}|((\d{1,3}\.){3}\d{1,3}))(:\d+)?(\/[-a-z\d%_.~+]*)*(\?[;&a-z\d%_.~+=-]*)?(#[-a-z\d_]*)?$/i;

  return pattern.test(str);
};
