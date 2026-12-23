# GrandLineX Easy-CLI

> Command line tools with checked options and an interactive mode

[![npm](https://img.shields.io/npm/v/@grandlinex/easy-cli?logo=npm)](https://www.npmjs.com/package/@grandlinex/easy-cli)
[![GitHub](https://img.shields.io/badge/GitHub-easy--cli-181717?logo=github)](https://github.com/GrandlineX/easy-cli)
[![License](https://img.shields.io/npm/l/@grandlinex/easy-cli)](LICENSE)

[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_easy-cli&metric=alert_status)](https://sonarcloud.io/summary/overall?id=GrandlineX_easy-cli)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_easy-cli&metric=coverage)](https://sonarcloud.io/summary/overall?id=GrandlineX_easy-cli)
[![Reliability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_easy-cli&metric=reliability_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_easy-cli)
[![Security](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_easy-cli&metric=security_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_easy-cli)
[![Maintainability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_easy-cli&metric=sqale_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_easy-cli)

**[Documentation](https://www.grandlinex.com/docs/packages/easy-cli/)** · [API reference](https://www.grandlinex.com/easy-cli/) · [Changelog](CHANGELOG.md) · [Migration](MIGRATION.md)

Part of [GrandLineX](https://www.grandlinex.com/), a modular TypeScript framework for servers and desktop apps.

> **Version 4 is an alpha version.** Install it with the tag `alpha`, without it npm installs
> the latest stable version. All GrandLineX packages need the same major and minor version.

## Install

```sh
npm install @grandlinex/easy-cli@alpha
```

The package is an ES module, so your project needs `"type": "module"`.

## Usage

```ts
import {
  CommandHandler,
  type IArgs,
  ShellCommand,
  type ShellCommandParentProps,
} from '@grandlinex/easy-cli';

class GreetCommand extends ShellCommand {
  constructor(props: ShellCommandParentProps) {
    super({
      ...props,
      name: 'greet',
      description: 'Greet somebody',
      properties: [{ key: 'name', type: 'string', required: true }],
    });
  }

  async run(args: IArgs) {
    console.log(`Hello ${args.getParameter<string>('name')}`);
    return true;
  }
}

class HelloCli extends CommandHandler {
  constructor() {
    super({ cmdName: 'hello', defaultInteractive: true });
    this.addCmd((props) => [new GreetCommand(props)]);
  }
}

await new HelloCli().run();
```

```sh
npx tsx cli.ts greet --name=Ada
npx tsx cli.ts --help
```

Without a command, `defaultInteractive` asks for the command and its values.

## License

[BSD-3-Clause](LICENSE)
