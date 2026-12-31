# Chapter 1 · Probability and counting

*Introduction to Probability*, second edition · Joseph K. Blitzstein and Jessica Hwang

[![Open the Python lab in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2001%20-%20Probability%20and%20Counting/01_Probability_and_Counting.ipynb) · [Read the notebook with outputs](01_Probability_and_Counting.ipynb)

Ask two people if they share a birthday. Now ask an entire class if *any* two people share one. You might expect both questions to have similar answers. In the second experiment, every new person brings several new chances for a match.

This chapter teaches you how to describe those chances, decide which outcomes deserve equal weight and check an answer by running the experiment in Python.

## Interactive edition

[**Buka Chapter 1 dalam bahasa Indonesia →**](https://farrelrassya.github.io/Introduction-to-Probability/)

[1.1](https://farrelrassya.github.io/Introduction-to-Probability/why.html) · [1.2](https://farrelrassya.github.io/Introduction-to-Probability/pebbles.html) · [1.3](https://farrelrassya.github.io/Introduction-to-Probability/naive.html) · [1.4.1](https://farrelrassya.github.io/Introduction-to-Probability/multiplication.html) · [1.4.2](https://farrelrassya.github.io/Introduction-to-Probability/overcounting.html) · [1.5](https://farrelrassya.github.io/Introduction-to-Probability/proofs.html) · [1.6](https://farrelrassya.github.io/Introduction-to-Probability/probability.html) · [1.7](https://farrelrassya.github.io/Introduction-to-Probability/recap.html) · [1.8](https://farrelrassya.github.io/Introduction-to-Probability/lab.html)

## Reading guide

Start with [From a question to a probability](01-sample-spaces.md). Each lesson ends with questions you can try before opening the answers. You can read the lessons without running any code.

| Book section | Lesson | Question to keep in mind |
|---|---|---|
| 1.1–1.3 | [01 · Sample spaces and events](01-sample-spaces.md) | What exactly counts as a success, and when is it safe to divide counts? |
| 1.4–1.4.1 | [02 · The multiplication rule](02-multiplication.md) | How can we count a tree of choices without drawing every branch? |
| 1.4.2 | [03 · Adjusting for overcounting](03-overcounting.md) | Do all the outcomes appear the same number of times? |
| 1.5 | [04 · Story proofs](04-story-proofs.md) | Can two different procedures produce exactly the same set of results? |
| 1.6–1.7 | [05 · Probability beyond counting](05-probability.md) | How do we handle unequal weights and overlapping ways to win? |
| 1.8 | [Python lab](01_Probability_and_Counting.ipynb) | How close do repeated experiments come to the exact probabilities? |

## A question to try before you read

You roll two independent fair dice. A friend offers you a choice between winning on a total of 11 and winning on a total of 12. They say there is just one way to make either sum. Which would you choose?

<details>
<summary>Check the argument with two different colors</summary>

Call the first die green and the second orange. The order in each pair below follows the colors.

| Total | Possible rolls | Probability |
|---|---|---|
| 11 | (5, 6) or (6, 5) | $2/36=1/18$ |
| 12 | (6, 6) | $1/36$ |

Choose 11. The dice can exchange roles on that sum. The two sixes look exactly the same after the exchange. Your friend grouped outcomes that have different chances.

This is why we keep labels while counting. [Lesson 03](03-overcounting.md) shows you when you can drop them safely.

</details>

## How to use the Python lab

Open the Colab badge and choose **Runtime → Run all**. The notebook uses a CPU, NumPy and Matplotlib. You don't need a GPU, a key, a dataset or a previous notebook. A seed makes the random experiments repeatable in the same environment.

The early sections turn the book's examples into small, executable checks. Section 1.8 follows the book's R examples in Python. The section keeps the original heading so you can find it alongside the book.

| If you're reading about… | In the notebook, look for… | Try changing… |
|---|---|---|
| Vectors and indexing | **Vectors** | The indices you keep. Predict the entries first. |
| Factorials and combinations | **Factorials and binomial coefficients** | The group size while keeping the population fixed. |
| Sampling | **Sampling and simulation** | Whether each ticket goes back into the bag. |
| Shuffled cards | **Matching problem simulation** | The deck size. Check a tiny deck by listing its orders. |
| Shared birthdays | **Birthday problem calculation and simulation** | The room size or the number of trials. Change one at a time. |

**One result worth investigating.** The lab's starting seed gives a birthday match in 4,994 of 10,000 rooms. That's 49.94%. The exact chance for a room of 23 is about 50.73%. The two answers fall on opposite sides of half. A simulation estimates a probability. The exact calculation decides which room size first crosses the threshold.

Try a different seed. Which numbers change? Which ones must stay the same? If an exact answer moves when only the seed changes, trace where a random draw entered the calculation.

## What comes next

Imagine that you learn the first two cards in a shuffled deck missed their positions. How should this change your estimate of a later match? Chapter 2 studies how to use information like that through conditional probability.

---

The examples and numbered figures follow Chapter 1 of *Introduction to Probability* by Joseph K. Blitzstein and Jessica Hwang. The practice questions and Python experiments are designed for this guide.
