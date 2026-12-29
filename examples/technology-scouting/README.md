# Which papers would you read before funding a prototype?

## Pick a field for your Q1 review

[View the CSV of all 76 shortlisted papers](shortlists-2026-12-28.csv) or choose a field below for a free weekly sample and Team monitoring options. We screened 414 papers published from October 1 through December 28, 2026. A paper stayed unless another in the same field matched or beat it on all three scores and beat it on at least one. Small fields can keep every paper.

| Weekly briefing | Papers screened | Kept |
| --- | ---: | ---: |
| [AI & Computing](https://frontierresearch.co/teams/briefing/ai?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=ai) | 32 | 10 |
| [Biomedicine & Health](https://frontierresearch.co/teams/briefing/bio?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=bio) | 142 | 7 |
| [Climate & Environment](https://frontierresearch.co/teams/briefing/climate?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=climate) | 26 | 5 |
| [Materials & Energy](https://frontierresearch.co/teams/briefing/materials?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=materials) | 25 | 9 |
| [Mathematics](https://frontierresearch.co/teams/briefing/math?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=math) | 1 | 1 |
| [Neuroscience](https://frontierresearch.co/teams/briefing/neuro?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=neuro) | 47 | 12 |
| [Physics](https://frontierresearch.co/teams/briefing/physics?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=physics) | 70 | 13 |
| [Quantum](https://frontierresearch.co/teams/briefing/quantum?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=quantum) | 42 | 8 |
| [Space & Astronomy](https://frontierresearch.co/teams/briefing/space?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting&utm_content=space) | 26 | 10 |
| Other frontiers | 3 | 1 |

The last row groups papers outside the nine weekly briefings. The [December 28 archive](https://zenodo.org/records/25733775) contains the source data for all ten rows. Run the script below once per field with that snapshot to repeat the screen.

## An example from electron microscopy

Two teams reported entanglement between free electrons and photons on December 9, 2026. A team designing an imaging experiment and a team building an optical interface might pick different papers first. A single overall score hides that choice.

| Paper | Evidence | Novelty | Impact |
| --- | ---: | ---: | ---: |
| [Preimesberger et al.](https://frontierresearch.co/breakthroughs/experimental-demonstration-of-electron-photon-entangleme-w4417091787?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting) | 88 | 85 | 55 |
| [Henke et al.](https://frontierresearch.co/breakthroughs/observation-of-quantum-entanglement-between-free-electro-w4416538195?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting) | 88 | 73 | 62 |

**Imaging.** Preimesberger and colleagues measured correlations in position and momentum. Start with their collection optics and the resolution they achieved. The paper’s DOI is `10.1038/s41567-026-03506-x`.

**Optical interfaces.** Henke and colleagues linked the electron’s path to the polarization of a photon. Start with the losses in the fiber and the number of detected pairs left after filtering. The DOI is `10.1038/s41567-026-03508-9`.

Both had **Early signal** confidence on December 28. Each score is out of 100. The [method](https://frontierresearch.co/methodology) uses evidence about the publication, signals of attention and influence, and estimates of originality. Commercial readiness, patentability and laboratory reproducibility each require a separate investigation.

## A Q1 2027 review meeting

- **R&D leads** can ask for usable pairs per second after selection, plus the collection efficiency. Record the conditions for each measurement before comparing them.
- **Deep-tech investors** can ask which elements of the apparatus the proposed product needs, what they cost, and which of them a second laboratory has reproduced.
- **Grant reviewers** can identify the measurement already demonstrated and the new milestone the proposal would test.
- **Patent researchers** can separate each apparatus into its components, track each disclosure to its earliest public version, and search the papers it cites. A journal date alone leaves the earliest public disclosure open.

[Open a sample Quantum briefing and see the Team plans.](https://frontierresearch.co/teams/briefing/quantum?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting) Turn to the weekly field briefings for ongoing monitoring across the team.

## Reproduce the shortlist in Python

Run from this directory with Python 3.9 or later. No account or package installation is required.

```sh
python3 shortlist.py --field quantum --since 2026-10-01 --until 2026-12-28 > quantum.csv
```

The [script](shortlist.py) reads the [public index](https://frontierresearch.co/data/frontier-index.json) and uses **publication dates**, inclusive at both ends. Change the field to `materials`, `bio`, `climate` or another index field. Omit `--until` to include papers through the dataset date. To repeat a review on the same data, save the JSON and add `--snapshot frontier-index.json`.

A paper stays on the list unless another in the same field and period scores at least as high on all three measures and higher on at least one. This is called a Pareto frontier. Exact ties stay. The CSV puts higher novelty first. The filter can miss useful papers for a particular engineering problem, so check the broader literature before excluding a design.

On the December 28, 2026 export, the screen kept **[8 of 42 quantum papers](quantum-2026-12-28.csv)**, including both above. New records and score updates can change that result. The weekly service groups papers by when they entered the index, so its counts can differ from a screen by publication date.

## Inspect the evidence with Claude, Gemini CLI or another MCP client

[Connect the Frontier research tools](../../README.md#connect-it), then try this request.

> Call `get_breakthrough` for W4417091787 and W4416538195. Give each paper’s DOI, date, three scores and confidence. For each experiment, identify what the researchers measured and which hardware they needed. Quote the units and selection conditions for any reported rate. Flag missing rates as unknown. Suggest one measurement a second lab could run before we fund a prototype. Separate that suggestion from the authors’ results.

Data from [Frontier](https://frontierresearch.co/data), methodology 1.3.1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The example CSV selects, reorders and abridges the original records.
