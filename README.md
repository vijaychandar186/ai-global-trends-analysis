# AI & Global Technology Landscape — Data Analysis

A research and data analysis project examining AI's structural impact across five interconnected domains: **labour markets**, **semiconductor supply chains**, **geopolitics**, **data governance**, and the **open-source model race**. Each domain has a dedicated Jupyter notebook backed by a real public dataset.

The centrepiece is an interactive treemap of **342 US occupations** from the Bureau of Labor Statistics, augmented with LLM-generated AI exposure scores (0–10).

This repo is inspired by [karpathy/jobs](https://github.com/karpathy/jobs).

---

## Research Domains

| Domain | Key Questions |
|--------|--------------|
| **Labour Market** | Which roles are being displaced vs. created? How does AI exposure correlate with pay, growth, and education? |
| **Semiconductor Industry** | Who controls the supply chain? How concentrated is leading-edge capacity? GPU vs. traditional chip dynamics. |
| **Geopolitics** | How do US export controls and the US–China investment gap reshape sovereign AI capacity? |
| **Data Privacy** | Where are GDPR fines landing? Which articles are most violated? What does enforcement look like in practice? |
| **Open-Source Models** | How does the open frontier compare to closed models on benchmarks, parameters, and cost? |

---

## Project Structure

```
notebooks/
  ai_labor_market_analysis.ipynb  # Main notebook — full analysis + interactive treemap
  semiconductors.ipynb            # Georgetown CSET chip supply chain data
  geopolitics.ipynb               # Our World in Data AI investment by country
  data_privacy.ipynb              # GDPR fines database (250 real enforcement actions)
  open_source_models.ipynb        # Epoch AI model benchmarks (132 models)
  image-classifier.ipynb          # PyTorch CNN trained on CIFAR-10
  matplotlib.ipynb                # Matplotlib/pyplot tutorial
  population.ipynb                # Simple population CSV demo

data/
  occupations.csv                 # BLS OOH: 342 occupations, pay, education, growth
  scores.json                     # LLM-generated AI exposure scores (0–10) + rationales
  semiconductors.csv              # CSET Chip Explorer: 1,305 rows, 317 companies, 113 segments
  geopolitics.csv                 # Private AI investment by region (2013–2024)
  data_privacy.csv                # 250 GDPR fines across 24 countries
  open_source_models.csv          # 132 models: parameters, benchmarks, open/closed
  atlantis.csv                    # Sample population time-series

site/
  index.html                      # Interactive treemap frontend
  data.json                       # Merged dataset written by the notebook

tests/
  test_main.py                    # Pytest suite

main.py                           # CLI entrypoint
pyproject.toml                    # Dependencies & tooling config
Justfile                          # Task runner (test / lint / validate)
```

---

## Quickstart

**Requirements:** Python 3.13, [uv](https://docs.astral.sh/uv/), [just](https://just.systems/)

```bash
# Install all dependencies
uv sync

# Launch a specific notebook
uv run jupyter notebook notebooks/ai_labor_market_analysis.ipynb

# Run lint + tests
just validate
```

### Dev Container

Open in VS Code and select **Reopen in Container**. The devcontainer image is pre-configured with Python 3.13, uv, just, Jupyter, and Pylance. Requires 4 CPU cores (`hostRequirements.cpus: 4`).

All dependencies install automatically via `uv sync` on container creation — no manual setup.

---

## Notebooks

### `ai_labor_market_analysis.ipynb` — Labour Market & AI Exposure

The primary analytical notebook. Loads `occupations.csv` (342 BLS roles) merged with `scores.json` (LLM-generated AI exposure scores).

| Section | Content |
|---------|---------|
| 1 | Dataset overview — 342 occupations, 143 M workers covered |
| 2 | Employment by sector — largest employers |
| 3 | Compensation — pay distribution, top earners, sector averages |
| 4 | Growth outlook 2024–2034 — fastest growing and declining roles |
| 5 | Education requirements — credential level vs. employment scale |
| 6 | AI exposure — score distribution, highest/lowest exposure occupations |
| 7 | Cross-dimensional analysis — pay × exposure scatter, sector heatmap |
| 8 | Interactive treemap — live D3 visualization on `http://localhost:8765` |
| 9 | Stop local server |

---

### `semiconductors.ipynb` — Chip Supply Chain

Uses the Georgetown CSET Chip Explorer dataset (2024): 1,305 records across 317 companies, 113 supply-chain segments, and 20 countries.

| Section | Content |
|---------|---------|
| 1 | Dataset overview — segment and country coverage |
| 2 | Market share by country (average across all segments) |
| 3 | Top 15 companies by average segment market share |
| 4 | Heatmap — US / China / Taiwan / Korea / Japan by top segments |
| 5 | Market share distribution: USA vs. China histogram |

**Data:** `data/semiconductors.csv` — Georgetown CSET / TechInsights analysis (2024)

---

### `geopolitics.ipynb` — AI Investment & Geopolitics

Uses Our World in Data's private AI investment series (sourced from Stanford HAI AI Index): China, United States, Europe, and World totals from 2013 to 2024.

| Section | Content |
|---------|---------|
| 1 | Investment trend over time by region |
| 2 | US vs. China — absolute values and year-on-year growth |
| 3 | US + China combined share of global AI investment |
| 4 | Cumulative investment 2013–2024 |
| 5 | US export control timeline (2018–2025) |

**Data:** `data/geopolitics.csv` — Our World in Data / Stanford HAI (2013–2024)

---

### `data_privacy.ipynb` — GDPR Enforcement

Uses the Privacy Affairs GDPR Fines database: 250 real enforcement decisions across 24 countries, with fine amounts, authorities, controllers, and articles violated.

| Section | Content |
|---------|---------|
| 1 | Total fines by country (top 15) |
| 2 | Annual fine value and volume (2019–2023) |
| 3 | Top 10 largest individual fines |
| 4 | Most frequently cited GDPR articles |
| 5 | Violation type — frequency vs. total fine value |

**Data:** `data/data_privacy.csv` — Privacy Affairs / TidyTuesday (250 fines, 24 countries)

---

### `open_source_models.ipynb` — The Open-Source Model Race

Uses the Epoch AI benchmark dataset: 132 models (78 open, 53 closed) with parameter counts, release dates, and benchmark scores across MMLU, BBH, GPQA, HELM MMLU, SEAL Coding, SEAL Math, and LMSys Elo.

| Section | Content |
|---------|---------|
| 1 | Model releases per year — open vs. closed |
| 2 | Parameter scaling scatter (log scale, 2019–2024) |
| 3 | MMLU distribution — open vs. closed histogram |
| 4 | Top 20 models by MMLU score |
| 5 | MMLU vs. BBH scatter — frontier comparison |

**Data:** `data/open_source_models.csv` — Epoch AI open-model-trends (2019–2024)

---

### `image-classifier.ipynb` — PyTorch CNN (CIFAR-10)

Trains a convolutional neural network on CIFAR-10 using PyTorch. Downloads the dataset automatically, trains for a configurable number of epochs, and evaluates per-class accuracy.

**Dependencies:** `torch`, `torchvision`, `tqdm` (CPU build — no GPU required)

---

## Interactive Treemap

Served by Section 8 of `ai_labor_market_analysis.ipynb` on `http://localhost:8765`.

Rectangle **area** is proportional to employment. **Colour** reflects the selected layer:

| Layer | Colour scale |
|-------|-------------|
| BLS Outlook | Blue (declining) → Red (growing) |
| Median Pay | Blue (low) → Red (high) |
| Education | Blue (no degree) → Red (doctoral) |
| AI Exposure | Blue (safe) → Red (high AI impact) |

A **sector filter** narrows the view to one industry. Click any tile to open the BLS occupation page.

---

## AI Exposure Scores

Scores in `data/scores.json` were generated by sending each occupation's full BLS description to an LLM with a structured rubric:

| Score | Category | Examples |
|-------|----------|---------|
| 0–1 | Minimal | Roofer, landscaper |
| 2–3 | Low | Electrician, firefighter |
| 4–5 | Moderate | Nurse, police officer |
| 6–7 | High | Teacher, accountant, journalist |
| 8–9 | Very high | Software developer, data analyst |
| 10 | Maximum | Data entry clerk |

> A high score does not predict job disappearance. It measures how much AI is reshaping the occupation — demand may grow as individual workers become more productive.

---

## Data Sources

| File | Rows | Source |
|------|------|--------|
| `occupations.csv` | 342 | [BLS Occupational Outlook Handbook](https://www.bls.gov/ooh/) (public domain) |
| `scores.json` | 342 | LLM scoring pipeline (structured rubric, one score per occupation) |
| `semiconductors.csv` | 1,305 | [Georgetown CSET Chip Explorer](https://chipexplorer.eto.tech/) / TechInsights (2024) |
| `geopolitics.csv` | 48 | [Our World in Data](https://ourworldindata.org/) / Stanford HAI AI Index (2013–2024) |
| `data_privacy.csv` | 250 | [Privacy Affairs GDPR Fines DB](https://www.privacyaffairs.com/gdpr-fines/) via TidyTuesday |
| `open_source_models.csv` | 132 | [Epoch AI](https://epochai.org/) open-model-trends benchmark dataset (2019–2024) |
| `atlantis.csv` | 22 | Synthetic population demo |

---

## Key Findings (2025–2026 context)

- AI was cited as the direct cause of **~55,000 US layoffs** in 2025; knowledge workers (score 7–10) face the highest displacement risk
- LinkedIn reports **1.3 M new AI-adjacent roles** created in two years; AI engineer is the fastest-growing technical title
- Global semiconductor sales hit **$791.7 B** in 2025 (+25.6% YoY), driven overwhelmingly by Nvidia GPU demand, not broad-based growth
- Taiwan (TSMC) controls **~68% of leading-edge fab capacity** (sub-10 nm); the US holds ~4%
- Chinese open-source models (DeepSeek, Qwen) account for **30% of global AI downloads**, surpassing US models at 15.7%
- The US has invested **$67 B** in private AI in 2023 alone — 8× China's $7.8 B that year
- IBM's 2025 breach report: **1 in 5 organisations** experienced breaches via shadow AI, adding $670 K per incident on average
- Luxembourg, Ireland, and France account for the bulk of GDPR fine totals due to hosting major tech company EU HQs

---

## Toolchain

| Tool | Role |
|------|------|
| [uv](https://docs.astral.sh/uv/) | Package manager & virtual environments |
| [just](https://just.systems/) | Task runner (`test`, `lint`, `validate`) |
| [pandas](https://pandas.pydata.org/) | Data wrangling |
| [matplotlib](https://matplotlib.org/) / [seaborn](https://seaborn.pydata.org/) | Visualisation |
| [numpy](https://numpy.org/) | Numerical computing |
| [torch](https://pytorch.org/) / [torchvision](https://pytorch.org/vision/) | Deep learning (image classifier) |
| [ipykernel](https://ipython.readthedocs.io/) / [ipywidgets](https://ipywidgets.readthedocs.io/) | Jupyter kernel & interactive widgets |
| [loguru](https://loguru.readthedocs.io/) | Logging |
| [mypy](https://mypy.readthedocs.io/) | Static type checking |
| [ruff](https://docs.astral.sh/ruff/) | Linting & formatting |
| [pytest](https://docs.pytest.org/) | Testing |
