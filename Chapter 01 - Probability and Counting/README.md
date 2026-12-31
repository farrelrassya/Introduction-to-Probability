# Chapter 1 · Probability and counting

*Introduction to Probability*, second edition · Joseph K. Blitzstein and Jessica Hwang

[![Open the Python lab in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2001%20-%20Probability%20and%20Counting/01_Probability_and_Counting.ipynb) · [Read the notebook with outputs](01_Probability_and_Counting.ipynb)

Pick two classmates before you ask about birthdays. If birthdays are independent and all 365 dates are equally likely, the chance they share one is 1 in 365. Ask a class of 23 whether *any* two people share a date and the chance rises above half.

Each of the 23 people has 22 possible partners. Since that counts each pair twice, there are $23\cdot22/2=253$ different pairs. Some classes have several matches, so adding up the chances for all those pairs would count the same class more than once. In [lesson 2](02-multiplication.md) you'll work out the probability by counting classes with *no* matches first.

## Reading the chapter in English

Start with [From a question to a probability](01-sample-spaces.md) and follow the links at the end of each lesson. Try the questions before opening the worked answers. You can read all five lessons without running any code.

| Book section | Lesson | Question to try |
|---|---|---|
| 1.1–1.3 | [01 · Sample spaces and events](01-sample-spaces.md) | When can you find a probability by dividing two counts? |
| 1.4–1.4.1 | [02 · The multiplication rule](02-multiplication.md) | How many five-card deals are possible if you record the order? |
| 1.4.2 | [03 · Adjusting for overcounting](03-overcounting.md) | If you ignore the order, how many deals give you the same hand? |
| 1.5 | [04 · Story proofs](04-story-proofs.md) | Does it matter whether you pick the captain or the team first? |
| 1.6–1.7 | [05 · Probability beyond counting](05-probability.md) | How do you count a single win when several cards match? |
| 1.8 | [Python lab](01_Probability_and_Counting.ipynb) | How close does a simulation come to the exact probability? |

## Guided examples in Indonesian

[**Buka Bab 1 dalam bahasa Indonesia →**](https://farrelrassya.github.io/Introduction-to-Probability/)

Try the [two-dice example](https://farrelrassya.github.io/Introduction-to-Probability/naive.html) on GitHub Pages with the question below. Follow the arrows to compare totals, then choose **Atur sendiri** to set your own target.

To find a formula, open [**Rumus dan penurunan**](https://farrelrassya.github.io/Introduction-to-Probability/naive.html#rumus) near the top of a lesson and choose the formula's name. Open **Dari mana rumusnya?** beneath the equation to see the derivation step by step.

In [the birthday experiment](https://farrelrassya.github.io/Introduction-to-Probability/birthday-problem.html), change the class size from 22 to 23. Scroll down to see why the 23rd person has 343 dates left if everyone is to have a different birthday.

| Book section | On GitHub Pages |
|---|---|
| 1.1 | [Weather forecasts](https://farrelrassya.github.io/Introduction-to-Probability/why.html) |
| 1.2 | [Pebble World and coin flips](https://farrelrassya.github.io/Introduction-to-Probability/pebbles.html) |
| 1.3 | [Equally likely outcomes](https://farrelrassya.github.io/Introduction-to-Probability/naive.html) |
| 1.4.1 | [Choice trees and sampling](https://farrelrassya.github.io/Introduction-to-Probability/multiplication.html) |
| 1.4.2 | [Combinations and repeated draws](https://farrelrassya.github.io/Introduction-to-Probability/overcounting.html) |
| 1.5 | [Teams, captains and committees](https://farrelrassya.github.io/Introduction-to-Probability/proofs.html) |
| 1.6 | [Weighted outcomes and the matching game](https://farrelrassya.github.io/Introduction-to-Probability/probability.html) |
| 1.7 | [Chapter review](https://farrelrassya.github.io/Introduction-to-Probability/recap.html) |
| 1.8 | [Simulations and Python](https://farrelrassya.github.io/Introduction-to-Probability/lab.html) |

## Would you bet on 11 or 12?

You roll two fair six-sided dice independently. Your friend offers the same prize for a total of 11 or 12, but you have to choose one before the roll. They think there's only one way to make each total. Which would you choose?

<details>
<summary>Try giving each die a color</summary>

Read the green die first and the orange die second. Each of the six green results goes with six orange results. That gives $6\cdot6=36$ equally likely pairs.

| Total | Possible rolls (green, orange) | Probability |
|---|---|---|
| 11 | (5, 6) or (6, 5) | $2/36=1/18$ |
| 12 | (6, 6) | $1/36$ |

Choose 11. Either die can show the 5 while the other shows 6. To make 12, both dice must show 6. Swapping them gives the same pair.

Your friend counted a 5 and a 6 as one result. [Lesson 3](03-overcounting.md) explains when it's safe to group outcomes that way.

</details>

## Running the original Python notebook in English

Use the Colab badge at the top and select **Runtime → Run all**. You can also [read the saved results on GitHub](01_Probability_and_Counting.ipynb). The notebook uses NumPy and Matplotlib on a CPU. You can start here without a GPU, an API key, a dataset or an earlier notebook.

The first sections check the chapter examples. Section **1.8 R** keeps the book's heading so you can follow along. You'll run those examples in Python.

| Topic | Notebook heading | Try this |
|---|---|---|
| Vectors and indexing | **Vectors** | Change the indices. Predict which entries you'll keep. |
| Factorials and combinations | **Factorials and binomial coefficients** | Change the group size and keep the population fixed. |
| Sampling | **Sampling and simulation** | Put each ticket back after you draw it, then try keeping it out. |
| Shuffled cards | **Matching problem simulation** | Use a deck small enough to list all the orders by hand. |
| Shared birthdays | **Birthday problem calculation and simulation** | Change the room size or the number of trials, one at a time. |

In **From one room to many**, the saved run found a match in 4,994 of 10,000 rooms of 23 people. That's 49.94%, just below half. The exact probability rounds to 50.73%, just above half. A simulation can land on either side, so use the formula to find the first room size that crosses 50%.

The seed in **Setup** lets you repeat the random draws in the same environment. Change `SEED` from `110` to `111` and run the notebook again. Which results moved? If an exact answer changed too, check where a random draw entered the calculation.

## Next chapter

Suppose you turn over the first two cards in the matching game and both miss. How does that change the chance of a match later in the deck? [Chapter 2](../Chapter%2002%20-%20Conditional%20Probability/README.md) uses conditional probability to answer questions like this.

---

The examples and numbered figures follow Chapter 1 of *Introduction to Probability* by Joseph K. Blitzstein and Jessica Hwang. This guide adds practice questions and Python experiments.
