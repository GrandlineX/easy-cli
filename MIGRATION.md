# Migration

## From 3.0 to 4.0

Update `@grandlinex/core` and `@grandlinex/easy-cli` together, they need the same version.
Your commands stay as they are. If you use modules or services of `core`, read
[its migration](https://github.com/GrandlineX/core/blob/master/MIGRATION.md).

## From 1.5 to 3.0

There is no version 2. Your commands stay the same.

Update the peer dependency:

```sh
npm install @grandlinex/easy-cli@3 @inquirer/prompts@8.7.0
```

`ProgressBar` is now part of `core`:

```ts
// Before
import { ProgressBar } from '@grandlinex/easy-cli';

// After
import { ProgressBar } from '@grandlinex/core';
```

The changes of `core` apply as well, see its
[MIGRATION.md](https://github.com/GrandlineX/core/blob/HEAD/MIGRATION.md).
