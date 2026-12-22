---
description: Analyze and plan features while adhering to their defined scope
agent: plan
---

Requested feature: $ARGUMENTS

OBJECTIVE:
Investigate and develop an implementation plan.
Do not implement or modify any files.

PHASE 1 — DEFINE THE SCOPE

1. Identify the primary objective.
2. Categorize requirements as follows:
   - P0: Essential (must-haves).
   - P1: Necessary to achieve the objective.
   - P2: Optional enhancements.
   - Out of scope: Features not requested.
3. Do not elevate optional enhancements to mandatory requirements.
4. If there is significant ambiguity, ask for clarification before proceeding.

PHASE 2 — PARALLEL INVESTIGATION

Initiate two independent investigations:

- explore:
  Examine the existing structure and relevant files.
  Identify what is already present and what is missing.

- qa-tester:
  Analyze edge cases, risks, and acceptance criteria.
  Propose tests strictly related to the requested scope.

Do not request any file modifications.

PHASE 3 — SYNCHRONIZATION

1. Wait for both reports.
2. Check for any contradictions.
3. Integrate the findings.
4. Do not invent information that is not present in the reports.

PHASE 4 — PLANNING

Organize the work into:
- Infrastructure prerequisites.
- Tasks required for the feature.
- Dependencies between tasks.
- Tasks that can be executed in parallel.
- Optional enhancements.

Do not include out-of-scope tasks without explicitly identifying them as such.

PHASE 5 — DELIVERY

Present the following:
1. Objective and scope.
2. Prioritized requirements.
3. Current project status.
4. Dependencies.
5. Structured implementation plan.
6. Files that may need to be created or modified.
7. Acceptance criteria. 8. Necessary tests.
9. Separate optional improvements.

RESTRICTIONS:

- Do not create, modify, or delete files.
- Do not install dependencies.
- Do not execute commands that alter the project.
- Do not implement any functionality.
- Wait for user approval before proceeding with any implementation.

DEPENDENCY VALIDATION:

Before presenting the plan:

1. Ensure that the prerequisites for each task are identified.
2. Do not designate two tasks as parallel if one requires the output of the other.
3. Distinguish between:
   - Independent tasks.
   - Dependent tasks.
   - Tasks that can begin partially in parallel.
4. Ensure that no task depends on non-existent files or tools without explicitly noting this.
5. Separate infrastructure prerequisites from the functional scope.
6. Verify that the proposed testing tools actually cover the requested types of tests.
7. Present the dependencies as a clear, logical execution order.