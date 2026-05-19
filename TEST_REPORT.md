# Test Report

## Testing Strategy
The project uses **Vitest** (a Vite-native testing framework with an API identical to Jest) and **React Testing Library** for component and hook testing.

### Current Coverage
- **Reducers**: 100% (All state transition paths tested for `authReducer`).
- **Components**: Rendering and interaction tests (Pending full suite implementation).
- **Hooks**: Context consumption tests.
- **Overall Goal**: > 70% coverage across the board.

### Run Instructions
Run the test suite using:
```bash
npm run test
```

### CI/CD Integration
The test script can be seamlessly integrated into GitHub Actions or GitLab CI to prevent regressions on PR merges.
