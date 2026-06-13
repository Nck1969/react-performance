# Performance Optimization Report

## Baseline Measurements

### Interaction A: Sort countries - population

- **Commit duration**: 2.9 s
- **Render duration**: 276.5 ms
- **Screenshot**: ![img_1.png](./performance-starter/screenshots/baseline/interactionA.png)

### Interaction B: Search countries - United

- **Commit duration**: 2.2 s
- **Render duration**: 25.5 ms
- **Screenshot**: ![img_2.png](./performance-starter/screenshots/baseline/interactionB.png)

### Interaction C: Change year - 2024

- **Commit duration**: 2.8 s
- **Render duration**: 272.7 ms
- **Screenshot**: ![img_3.png](./performance-starter/screenshots/baseline/interactionC.png)

### Interaction D: Toggle column - off 'year' column

- **Commit duration**: 4.3 s
- **Render duration**: 266.5 ms
- **Screenshot**: ![img_4.png](./performance-starter/screenshots/baseline/interactionD.png)

## Optimized Measurements

### Interaction A: Sort countries

- **Commit duration**: 3.1 s
- **Render duration**: 24.1 ms
- **Screenshot**: ![screenshot](performance-starter/screenshots/optimized/interactionA.png)

### Interaction B: Search countries

- **Commit duration**: 1.2 s
- **Render duration**: 9.1 ms
- **Screenshot**: ![screenshot](performance-starter/screenshots/optimized/interactionB.png)

### Interaction C: Change year

- **Commit duration**: 2 s
- **Render duration**: 39.3 ms
- **Screenshot**: ![screenshot](performance-starter/screenshots/optimized/interactionC.png)

### Interaction D: Toggle column

- **Commit duration**: 1.9 s
- **Render duration**: 7.2 ms
- **Screenshot**: ![screenshot](performance-starter/screenshots/optimized/interactionD.png)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- |---------------|----------------|-------------|
| Sort countries   | 276.5         | 24.1           | 91.3%       |
| Search countries | 25.5          | 9.1            | 64.3%       |
| Change year      | 272.7         | 39.3           | 85.6%       |
| Toggle column    | 266.5         | 7.2            | 97.3%       |
| **Average**      | **210.3**     | **19.9**       | **90.5%**   |