# Junior Builders — Code Examples for Claude Code
# Load with: "read CLAUDE.examples.md"

---

## Separation of Concerns

### ❌ WRONG — database call inside a component
```typescript
function MissionCard({ missionId }) {
  const [mission, setMission] = useState(null);
  useEffect(() => {
    db.mission.findUnique({ where: { id: missionId } }).then(setMission);
  }, [missionId]);
  return <div>{mission?.title}</div>;
}
```

### ✅ CORRECT — component calls service, service calls database
```typescript
// src/features/missions/services/mission.service.ts
export async function getMissionById(id: string): Promise<Mission | null> {
  return db.mission.findUnique({ where: { id } });
}

// src/features/missions/components/MissionCard.tsx
function MissionCard({ missionId }: { missionId: string }) {
  const { data: mission, isLoading, error } = useQuery({
    queryKey: ['mission', missionId],
    queryFn: () => getMissionById(missionId),
  });
  if (isLoading) return <Skeleton />;
  if (error) return <ErrorMessage message="Failed to load mission" />;
  return <div>{mission?.title}</div>;
}
```

---

## Feature Folder Structure — Visual Reference

Use this as the reference structure when creating any new feature.
Every feature follows the same pattern. No exceptions.

```
src/
  features/
    missions/
      components/
        MissionCard.tsx          ← UI only, no logic
        MissionList.tsx          ← UI only, no logic
      services/
        mission.service.ts       ← business logic only
        progress.service.ts      ← XP and completion logic
      hooks/
        useMissionProgress.ts    ← TanStack Query logic for this feature
      types/
        mission.types.ts         ← TypeScript interfaces + Zod schemas
    auth/
      components/
        LoginForm.tsx
      services/
        auth.service.ts
      hooks/
        useSession.ts
      types/
        auth.types.ts
  shared/
    components/
      Button.tsx                 ← used by more than one feature
      ErrorMessage.tsx
    services/
      logger.ts                  ← used by more than one feature
    utils/
      formatXP.ts
  lib/
    db.ts                        ← database connection only
    store.ts                     ← Zustand global state
```

Rule: if a file is used by only one feature — it lives inside that feature.
If it is used by two or more features — it lives in `/shared`.

---

## Circular Dependency — How to Fix

### ❌ WRONG — features importing from each other
```typescript
// features/auth/services/auth.service.ts
import { calculateXP } from '../missions/services/progress.service'; // auth importing from missions

// features/missions/services/progress.service.ts
import { getCurrentUser } from '../auth/services/auth.service'; // missions importing from auth
// This creates a circle: auth → missions → auth
```

### ✅ CORRECT — shared logic in /shared
```typescript
// shared/utils/xp.ts
export function calculateXP(missionDuration: number): number { ... }

// shared/utils/user.ts
export function getCurrentUser(): User { ... }

// Now both features import from shared — no circle
import { calculateXP } from '@/shared/utils/xp';
import { getCurrentUser } from '@/shared/utils/user';
```

---

## Guard Clauses

### ❌ WRONG — nested pyramid
```typescript
function processMissionCompletion(user: User | null, mission: Mission | null): string {
  if (user) {
    if (mission) {
      if (!mission.isCompleted) {
        return `Completed: ${mission.title}`;
      }
    }
  }
  return 'Error';
}
```

### ✅ CORRECT — guard clauses
```typescript
function processMissionCompletion(user: User | null, mission: Mission | null): string {
  if (!user) return 'No user provided';
  if (!mission) return 'No mission provided';
  if (mission.isCompleted) return 'Mission already completed';
  return `Completed: ${mission.title}`;
}
```

---

## Complexity — Extracting Inner Logic

### ❌ WRONG — too many levels of nesting, high complexity
```typescript
function calculateMissionXP(mission: Mission): XPResult {
  if (mission.steps.length > 0) {
    let total = 0;
    for (const step of mission.steps) {
      if (step.isCompleted) {
        if (step.hasBonus) {
          total += step.baseXP * BONUS_MULTIPLIER;
        } else {
          total += step.baseXP;
        }
      }
    }
    if (total > MAX_XP_PER_MISSION) {
      return { xp: MAX_XP_PER_MISSION, capped: true };
    }
    return { xp: total, capped: false };
  }
  return { xp: 0, capped: false };
}
```

### ✅ CORRECT — inner logic extracted to named functions
```typescript
const MAX_XP_PER_MISSION = 350;
const BONUS_MULTIPLIER = 1.5;

function calculateStepXP(step: MissionStep): number {
  if (!step.isCompleted) return 0;
  return step.hasBonus ? step.baseXP * BONUS_MULTIPLIER : step.baseXP;
}

function sumStepXP(steps: MissionStep[]): number {
  return steps.reduce((total, step) => total + calculateStepXP(step), 0);
}

function calculateMissionXP(mission: Mission): XPResult {
  if (!mission.steps.length) return { xp: 0, capped: false };
  const total = sumStepXP(mission.steps);
  const xp = Math.min(total, MAX_XP_PER_MISSION);
  return { xp, capped: total > MAX_XP_PER_MISSION };
}
```

---

## TanStack Query vs useEffect

### ❌ WRONG — useEffect for data fetching
```typescript
function MissionList() {
  const [missions, setMissions] = useState([]);
  useEffect(() => {
    fetchMissions().then(setMissions);
  }, []);
  return <div>{missions.map(m => <div>{m.title}</div>)}</div>;
}
```

### ✅ CORRECT — TanStack Query
```typescript
function MissionList() {
  const { data: missions, isLoading, error } = useQuery({
    queryKey: ['missions'],
    queryFn: fetchMissions,
  });
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Could not load missions." />;
  if (!missions?.length) return <EmptyState message="No missions found." />;
  return <div>{missions.map(m => <div>{m.title}</div>)}</div>;
}
```

---

## Zustand — Shared Client State

### ❌ WRONG — prop drilling through 3 levels
```typescript
<LevelPage progress={progress}>
  <MissionList progress={progress}>
    <MissionCard progress={progress}>
      <XPBar progress={progress} />
    </MissionCard>
  </MissionList>
</LevelPage>
```

### ✅ CORRECT — Zustand store
```typescript
// src/lib/store.ts
export const useProgressStore = create<ProgressStore>((set) => ({
  currentXP: 0,
  currentLevel: 0,
  completedMissions: [],
  addXP: (amount: number) => set((state) => ({ currentXP: state.currentXP + amount })),
}));

// Any component reads directly — no prop drilling
function XPBar() {
  const currentXP = useProgressStore((state) => state.currentXP);
  return <div>{currentXP} XP</div>;
}
```

---

## Zod Validation

### ❌ WRONG — no validation
```typescript
async function fetchMission(id: string): Promise<Mission> {
  const response = await fetch(`/api/missions/${id}`);
  return response.json() as Mission;
}
```

### ✅ CORRECT — Zod validates at runtime, type inferred from schema
```typescript
const MissionSchema = z.object({
  id: z.string().cuid(),
  title: z.string(),
  description: z.string(),
  xpReward: z.number().int().positive(),
  levelId: z.number().int().min(0).max(3),
  isCompleted: z.boolean(),
});

type Mission = z.infer<typeof MissionSchema>;

async function fetchMission(id: string): Promise<Mission> {
  const response = await fetch(`/api/missions/${id}`);
  const data: unknown = await response.json();
  return MissionSchema.parse(data);
}
```

### Schema Sharing — Single Source of Truth

Schemas live in `/features/[feature]/types/feature.types.ts`.
Both the API route (backend) and the form component (frontend) import
the same schema from this single location.

### ❌ WRONG — schema duplicated in two places
```typescript
// app/api/missions/route.ts
const MissionSchema = z.object({ title: z.string(), xpReward: z.number() }); // defined here

// features/missions/components/MissionForm.tsx
const MissionSchema = z.object({ title: z.string(), xpReward: z.number() }); // defined again — two sources of truth
```

### ✅ CORRECT — schema defined once, imported everywhere
```typescript
// features/missions/types/mission.types.ts
export const MissionSchema = z.object({ title: z.string(), xpReward: z.number() });
export type Mission = z.infer<typeof MissionSchema>;

// app/api/missions/route.ts
import { MissionSchema } from '@/features/missions/types/mission.types';

// features/missions/components/MissionForm.tsx
import { MissionSchema } from '@/features/missions/types/mission.types';
```

---

## Testing — Mocking External Calls

### ❌ WRONG — hitting real database in tests
```typescript
it('should return mission', async () => {
  const mission = await getMissionById('0-1'); // real database call — slow, unreliable
  expect(mission?.title).toBe('Setting Up Your Workshop');
});
```

### ✅ CORRECT — mocked external calls
```typescript
import { db } from '@/lib/db';
jest.mock('@/lib/db');

describe('getMissionById', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return mission when found', async () => {
    const mockMission = { id: '0-1', title: 'Setting Up Your Workshop', xpReward: 100 };
    (db.mission.findUnique as jest.Mock).mockResolvedValue(mockMission);

    const result = await getMissionById('0-1');
    expect(result?.title).toBe('Setting Up Your Workshop');
  });

  it('should return null when mission does not exist', async () => {
    (db.mission.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await getMissionById('non-existent');
    expect(result).toBeNull();
  });
});
```

---

## TypeScript — no any

### ❌ WRONG
```typescript
function processStep(data: any) {
  return data.content;
}
```

### ✅ CORRECT
```typescript
function processStep(data: unknown): string {
  if (typeof data === 'object' && data !== null && 'content' in data) {
    return String(data.content);
  }
  throw new Error('Invalid step data shape');
}
```

---

## import type — Type-Only Imports

### ❌ WRONG — mixing type and value imports
```typescript
import { Mission, getMissionById } from './mission.service';
```

### ✅ CORRECT — separate type imports from value imports
```typescript
import type { Mission } from './mission.types';
import { getMissionById } from './mission.service';
```

---

## Exhaustive Type Checking — Never Miss a Case

When you add a new value to a union type, TypeScript will error on every
switch statement that does not handle it. This catches the #1 cause of
"I added a feature and it broke something else" bugs.

### ❌ WRONG — silent failure when new status is added
```typescript
type MissionStatus = 'locked' | 'available' | 'completed';

function getStatusLabel(status: MissionStatus): string {
  switch (status) {
    case 'locked': return 'Locked';
    case 'available': return 'Start Mission';
    // 'completed' is unhandled — returns undefined silently
  }
}
```

### ✅ CORRECT — TypeScript errors immediately when a case is missing
```typescript
function getStatusLabel(status: MissionStatus): string {
  switch (status) {
    case 'locked': return 'Locked';
    case 'available': return 'Start Mission';
    case 'completed': return 'Completed ✓';
    default:
      const _exhaustive: never = status;
      throw new Error(`Unhandled mission status: ${status}`);
  }
}
// Now if you add 'inProgress' to MissionStatus, TypeScript immediately
// flags this function and every other switch on MissionStatus that needs updating.
```

---

## Naming — Self-Documenting Logic

The goal is code that reads like plain English. No comments needed to explain what it does.

### ❌ WRONG — cryptic, requires a comment to understand
```typescript
// check if kid can access mission
if (u.xp >= m.minXP && u.lvl >= m.lvl && !u.banned) {
  unlockMission(u, m);
}
```

### ✅ CORRECT — naming explains the logic completely
```typescript
const hasEnoughXP = user.xp >= mission.minimumXP;
const hasReachedRequiredLevel = user.level >= mission.requiredLevel;
const isAllowedAccess = !user.isBanned;

if (hasEnoughXP && hasReachedRequiredLevel && isAllowedAccess) {
  unlockMission(user, mission);
}
```

The second version reads as a sentence. No comment needed.
Each boolean name explains exactly what it represents and why it matters.

---

## Error Handling

### ❌ WRONG — silent failure
```typescript
try {
  await completeMission(userId, missionId);
} catch (e) {
  console.log(e);
}
```

### ✅ CORRECT — explicit with context
```typescript
try {
  await completeMission(userId, missionId);
} catch (error) {
  const message = error instanceof Error ? error.message : 'Unknown error';
  logger.error('Failed to complete mission', { error: message, userId, missionId });
  throw new Error(`Mission completion failed: ${message}`);
}
```
