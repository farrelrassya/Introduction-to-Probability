# Chapter 2 · Conditional probability

*Introduction to Probability*, second edition · Joseph K. Blitzstein and Jessica Hwang

[![Open the Python lab in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2002%20-%20Conditional%20Probability/02_Conditional_Probability.ipynb) · [Read the notebook with outputs](02_Conditional_Probability.ipynb) · [Chapter 1](https://github.com/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2001%20-%20Probability%20and%20Counting/README.md)

You choose a door. The host opens a different one and shows you a goat. Two doors are still closed. What did you learn?

It matters whether the host knew where the car was. It also matters which doors he was allowed to open. This chapter teaches you to reconstruct how a clue was generated, keep the possibilities that fit it and work out how much weight each should receive.

## Interactive edition

[**Buka Chapter 2 dalam bahasa Indonesia →**](https://farrelrassya.github.io/Introduction-to-Probability/chapter-02.html)

Play Monty Hall, follow the same piece of evidence through Bayes’ rule, and test your reasoning with two questions per lesson. Progress is saved in your browser when local storage is available.

[2.1](https://farrelrassya.github.io/Introduction-to-Probability/conditioning.html) · [2.2](https://farrelrassya.github.io/Introduction-to-Probability/conditional-probability.html) · [2.3](https://farrelrassya.github.io/Introduction-to-Probability/bayes.html) · [2.4](https://farrelrassya.github.io/Introduction-to-Probability/evidence.html) · [2.5](https://farrelrassya.github.io/Introduction-to-Probability/independence.html) · [2.6](https://farrelrassya.github.io/Introduction-to-Probability/updating.html) · [2.7.1](https://farrelrassya.github.io/Introduction-to-Probability/monty-hall.html) · [2.7.2](https://farrelrassya.github.io/Introduction-to-Probability/first-step.html) · [2.8](https://farrelrassya.github.io/Introduction-to-Probability/paradoxes.html) · [2.9](https://farrelrassya.github.io/Introduction-to-Probability/recap-02.html) · [2.10](https://farrelrassya.github.io/Introduction-to-Probability/lab-02.html)

## Reading guide

Start with [How evidence changes a probability](01-conditioning.md). Each lesson works through the mathematics and ends with two practice questions. Try each one before opening its answer. You can read all six lessons without Python.

| Book section | Lesson | A question to answer |
|---|---|---|
| 2.1–2.2 | [01 · Conditioning](01-conditioning.md) | Why does meeting a randomly chosen child give different information from reading a family record? |
| 2.3 | [02 · Bayes' rule and total probability](02-bayes.md) | How can a positive result on a good test leave a disease unlikely? |
| 2.4 | [03 · Extra evidence](03-extra-evidence.md) | How do you use what you already know to predict the next flip? |
| 2.5–2.6 | [04 · Independence and repeated updates](04-independence.md) | When does a second positive result add information? |
| 2.7 | [05 · Conditioning and first-step analysis](05-first-step.md) | What can a single step tell you about a game that might last indefinitely? |
| 2.8–2.9 | [06 · Pitfalls, paradoxes and recap](06-pitfalls.md) | How can someone lead in every group and fall behind overall? |
| 2.10 | [Python lab](02_Conditional_Probability.ipynb) | Can you reproduce the answers by counting and by simulation? |

## A question to try before you read

Draw a card uniformly from a standard deck. Someone tells you it's a heart. What's the chance it's red? Now reverse the question. You're told it's red. What's the chance it's a heart?

<details>
<summary>Check which cards remain possible</summary>

All 13 hearts are red. So the first chance is one. Among the 26 red cards, only 13 are hearts. The second chance is one half.

In symbols, with $H$ for a heart and $R$ for red, $P(R\mid H)=1$ while $P(H\mid R)=1/2$. Read what follows the vertical bar first. It tells you which group to look at. Both questions count the same set of hearts in their numerator.

[Lesson 01](01-conditioning.md) repeats this idea with two cards drawn without replacement. That's where the direction of the question becomes easy to lose track of.

</details>

## How to use the Python lab

Open the Colab badge and choose **Runtime → Run all**. A CPU is enough. The lab uses Python, NumPy and Matplotlib, with no dataset, key or earlier notebook required. Fixed seeds make the simulated trials repeatable in the same environment.

**For a short practical session**, run **Setup**, then go straight to **2.10 R**. That section follows the book's R examples in Python. The earlier cells explore the mathematical examples from the lessons.

| In the lab | What to watch | Try this |
|---|---|---|
| Two children | The denominator changes while the number of two-girl families stays fixed. | List the family type admitted by the broader clue. |
| Unanimous agreement | A shared error can make many votes carry little new information. | Change the shared error probability to zero and run that cell again. |
| Simpson's paradox | Each dot shows one doctor's actual case mix. | Compare both lines at the same horizontal position. |
| Monty Hall simulation | Staying and switching score the same set of games. | Change the seed and predict which exact probabilities stay fixed. |
| Play a round | The demonstration answers the prompts automatically. | Set `play_live = True` and rerun the play cell to choose a door yourself. |
| Under the hood | The host favors one door when he has a choice. | Compare the chance of winning before and after seeing which door opened. |

**One result worth checking.** In the recorded run, 25,075 simulated families have two girls. They make up about half of the families with an elder girl and about a third of the families with at least one girl. The numerator didn't move. Your choice of which families to count changed the question.

## What comes next

We can describe a particular event, such as seeing two heads. What if we want a single description of every possible number of heads? Chapter 3 introduces random variables and their distributions.

---

The examples and seven numbered figures follow Chapter 2 of *Introduction to Probability* by Joseph K. Blitzstein and Jessica Hwang. The practice questions here were written for this guide. The book's separate exercise set in Section 2.11 is outside this guide.
