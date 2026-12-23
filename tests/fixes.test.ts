import { beforeEach, describe, expect, test, vi } from 'vitest';
import * as process from 'process';
import * as prompts from '@inquirer/prompts';
import {
  type CmdProperty,
  CommandHandler,
  type IArgs,
  InteractionArgs,
  ShellCommand,
  type ShellCommandParentProps,
} from '../src';

vi.mock('@inquirer/prompts');
vi.mock('process', async (original) => ({
  ...(await original<typeof process>()),
  exit: vi.fn(),
}));
// Reads package.json relative to the build
vi.mock('../src/utils/Version', () => ({ default: () => '0.0.0' }));

const received = vi.fn();

class Paint extends ShellCommand {
  constructor(props: ShellCommandParentProps, properties: CmdProperty[]) {
    super({ ...props, name: 'paint', description: 'Paint', properties });
  }

  async run(args: IArgs) {
    received(args.getParameter('color'));
    return true;
  }
}

class Handler extends CommandHandler {
  constructor(property: Partial<CmdProperty> = {}, cmdName?: string) {
    super({ cmdName });
    this.addCmd((props) => [
      new Paint(props, [
        { key: 'color', type: 'boolean', required: true, ...property } as any,
      ]),
    ]);
  }
}

function interactive() {
  const args = new InteractionArgs();
  args.param.set('interactive', null);
  return args;
}

beforeEach(() => {
  vi.resetAllMocks();
});

describe('interactive mode', () => {
  test.each([true, false])('asks for a boolean: %s', async (answer) => {
    vi.mocked(prompts.select).mockResolvedValueOnce('paint');
    vi.mocked(prompts.confirm).mockResolvedValueOnce(answer);
    await new Handler({ description: 'Use color?' }).run(interactive());
    expect(prompts.confirm).toHaveBeenCalledWith({
      message: 'Use color?',
      default: false,
    });
    expect(received).toHaveBeenCalledWith(answer);
  });

  test('uses default and validate of a boolean', async () => {
    vi.mocked(prompts.select).mockResolvedValueOnce('paint');
    vi.mocked(prompts.confirm)
      .mockResolvedValueOnce(false)
      .mockResolvedValueOnce(true);
    await new Handler({
      default: async () => true,
      validate: (value) => value === true || 'Only color',
    }).run(interactive());
    expect(prompts.confirm).toHaveBeenCalledTimes(2);
    expect(prompts.confirm).toHaveBeenCalledWith({
      message: 'color',
      default: true,
    });
    expect(received).toHaveBeenCalledWith(true);
  });
});

describe('error message', () => {
  test.each([
    ['my-tool', 'my-tool'],
    [undefined, 'easy-script'],
  ])('cmdName %s', async (cmdName, expected) => {
    const handler = new Handler({}, cmdName);
    const error = vi.spyOn(handler, 'error');
    const args = new InteractionArgs();
    args.cmd.push('unknown');
    await handler.run(args);
    expect(process.exit).toHaveBeenCalledWith(1);
    expect(error).toHaveBeenCalledWith(
      `Exit with error! Run "${expected} --help" for more information`,
    );
  });
});
