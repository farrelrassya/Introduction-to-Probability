# Chapter 2 · Conditional probability

*Introduction to Probability*, second edition · Joseph K. Blitzstein and Jessica Hwang

[![Open the Python lab in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2002%20-%20Conditional%20Probability/02_Conditional_Probability.ipynb) · [Read the notebook with outputs](02_Conditional_Probability.ipynb) · [Chapter 1](https://github.com/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2001%20-%20Probability%20and%20Counting/README.md)

You pick door 1. The host opens door 2 and shows you a goat. Should you switch to door 3?

Suppose the host knows where the car is. He always reveals a goat, flips a fair coin if he can show either goat and always offers a switch. Now imagine a host who opens one of the two unchosen doors at random and happens to reveal a goat. Would you give door 3 the same chance in both games?

A **conditional probability** tells you the chance of an event given what you've learned. To calculate it, you often need to know how you got that information.

## Reading the chapter in English

Start with [How evidence changes a probability](01-conditioning.md). Each lesson ends with two questions. Try them on paper, then open the worked answers to compare your reasoning. You can read all six lessons without running any code.

| Book section | Lesson | Question to try |
|---|---|---|
| 2.1–2.2 | [01 · Conditioning](01-conditioning.md) | How does meeting a child at random differ from checking a family record? |
| 2.3 | [02 · Bayes' rule and total probability](02-bayes.md) | A test detects 95% of cases. Why might only 16% of people who test positive have the condition? |
| 2.4 | [03 · Extra evidence](03-extra-evidence.md) | After three heads, what would you predict for the fourth flip? |
| 2.5–2.6 | [04 · Independence and repeated updates](04-independence.md) | How much does a second positive result tell you? |
| 2.7 | [05 · Conditioning and first-step analysis](05-first-step.md) | Should you switch doors? How can you solve a game with no fixed number of rounds? |
| 2.8–2.9 | [06 · Pitfalls, paradoxes and recap](06-pitfalls.md) | How can one doctor lead for each procedure and fall behind overall? |
| 2.10 | [Python lab](02_Conditional_Probability.ipynb) | How close do 100,000 simulated games come to the probabilities you calculated? |

## Guided examples in Indonesian

[**Buka Bab 2 dalam bahasa Indonesia →**](https://farrelrassya.github.io/Introduction-to-Probability/chapter-02.html)

On GitHub Pages, try the guided example in [section 2.6](https://farrelrassya.github.io/Introduction-to-Probability/updating.html). Fred gets a copy of his first test report. Choose **Lakukan tes baru** to see what changes when the lab runs a fresh test. Choose **Atur sendiri** to vary the chance that the report is a copy.

To follow the math, open **Rumus dan penurunan** in a lesson and select a formula. Under it, choose **Dari mana rumusnya?** for the steps that lead to the formula. Each lesson has two practice questions. Your browser saves your progress when local storage is available.

| Book section | On GitHub Pages |
|---|---|
| 2.1 | [Clouds and a 100-day weather diary](https://farrelrassya.github.io/Introduction-to-Probability/conditioning.html) |
| 2.2 | [Cards, families and Pebble World](https://farrelrassya.github.io/Introduction-to-Probability/conditional-probability.html) |
| 2.3 | [Bayes' rule, odds and test results](https://farrelrassya.github.io/Introduction-to-Probability/bayes.html) |
| 2.4 | [Predicting another flip and interpreting a unanimous vote](https://farrelrassya.github.io/Introduction-to-Probability/evidence.html) |
| 2.5 | [Independence before and after conditioning](https://farrelrassya.github.io/Introduction-to-Probability/independence.html) |
| 2.6 | [Updating with two reports](https://farrelrassya.github.io/Introduction-to-Probability/updating.html) |
| 2.7.1 | [Play Monty Hall](https://farrelrassya.github.io/Introduction-to-Probability/monty-hall.html) |
| 2.7.2 | [Extinction and gambler's ruin](https://farrelrassya.github.io/Introduction-to-Probability/first-step.html) |
| 2.8 | [Conditional probability mistakes and Simpson's paradox](https://farrelrassya.github.io/Introduction-to-Probability/paradoxes.html) |
| 2.9 | [Chapter review](https://farrelrassya.github.io/Introduction-to-Probability/recap-02.html) |
| 2.10 | [Simulations and Python](https://farrelrassya.github.io/Introduction-to-Probability/lab-02.html) |

## A one-card question to try first

Draw a card at random from a standard deck. You're told it's a heart. What's the chance it's red? Now imagine the only thing you learn about the card is that it's red. What's the chance it's a heart?

<details>
<summary>Compare the two groups of cards</summary>

Let $H$ mean the card is a heart and $R$ mean it's red. Start by reading the event on the right of the bar. That's the information you have.

All 13 hearts are red, so $P(R\mid H)=13/13=1$. There are 26 red cards, including 13 hearts, so $P(H\mid R)=13/26=1/2$.

Both fractions have the same 13 hearts in the numerator. The first compares them with all the hearts and the second compares them with all the red cards. [Lesson 01](01-conditioning.md) asks a similar pair of questions after you draw two cards without replacement.

</details>

## Running the Python notebook in English

Open the Colab badge at the top and choose **Runtime → Run all**. The notebook uses NumPy and Matplotlib on a CPU. You can run it without a dataset, an API key or an earlier notebook. Fixed seeds let you repeat the simulated draws in the same environment.

For a shorter session, run **Setup** and jump to **2.10 R**. The heading matches the book, and the notebook runs those experiments in Python. The earlier sections work through examples from the six lessons.

| In the lab | What to look for | Try it |
|---|---|---|
| Two children | Both clues keep all families with two girls. | Find the family type that only the broader clue admits. |
| Unanimous agreement | A shared error can make a large panel agree. | Replace `F(1, 20)` with `0` in the line that sets `shared` and rerun the cell. |
| Simpson's paradox | Each dot marks a doctor's actual mix of cases. | Compare the two lines at the same horizontal position. |
| Monty Hall simulation | Staying and switching use the same games. | Change the seed and see which estimates move and which exact probabilities stay fixed. |
| Play a round | The demonstration chooses a door for you. | Set `play_live = True` and rerun the play cell to choose for yourself. |
| Under the hood | Monty favors one door when he has a choice. | Compare the overall chance of winning with the chance after he opens a specific door. |

In the saved run, 25,075 of the 100,000 families have two girls. The first clue keeps 50,059 families whose older child is a girl. The second keeps 75,109 families with at least one girl.

$$
\frac{25075}{50059}\approx 0.501,\qquad \frac{25075}{75109}\approx 0.334.
$$

The extra 25,050 families all have an older boy and a younger girl. They change the denominator without adding a single two-girl family to the numerator.

## What comes next

You can now find the chance of a particular event, such as two heads in three flips. Chapter 3 introduces random variables and distributions so you can describe all the possible head counts together.

---

The examples and seven numbered figures follow Chapter 2 of *Introduction to Probability* by Joseph K. Blitzstein and Jessica Hwang. The practice questions were written for this guide. The book's separate exercise set in section 2.11 falls outside the guide.
