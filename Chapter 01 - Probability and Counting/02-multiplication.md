[Chapter guide](README.md) · [← Sample spaces](01-sample-spaces.md) · **02 of 05** · [Next · Overcounting →](03-overcounting.md)

# 1.4 How to count

How long would it take to list every possible deal of five cards in order? You can count the deals by tracking how many choices remain after each card. We'll start with a tree you can draw and end with a roomful of birthdays.

## Why counting needs a method

Recall the naive definition. When all outcomes are equally likely,

$$
P(A) = \frac{\lvert A \rvert}{\lvert S \rvert}.
$$

In pebble language, we divide the pebbles inside the event $A$ by all the pebbles in the sample space $S$.

For one die, you can count six pebbles by eye. Now deal five cards from a standard deck and write them down in order. There are more than 311 million possible records. Once you know how to count without replacement, you can check that number by multiplying the five integers from 52 down to 48. The part of mathematics that studies clever ways to count is called **combinatorics**. We borrow a few of its basic tools here.

## 1.4.1 Multiplication rule

### The idea

Suppose you own three shirts and four pairs of trousers. How many outfits can you wear? Take the first shirt. It goes with 4 pairs of trousers, so it gives 4 outfits. The second shirt gives 4 more, and so does the third. That makes $4 + 4 + 4 = 12$, or $3 \cdot 4$.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.2.png" width="1062" alt="Tree with three main branches that each split into four smaller branches"></p>

<p align="center"><em>One path from left to right is one complete outcome.</em></p>

A **tree diagram** (figure 1.2) shows the same reasoning. Start at the point on the left. The three long branches are the outcomes of the first step, called Experiment A. For us, they are the shirts. Each long branch then splits into four short ones, the outcomes of Experiment B. Those are the trousers. Every circle on the right is one outfit, and only one path leads to it. You see three bunches of four circles, so there are 12.

**Multiplication rule (Theorem 1.4.1).** A **compound experiment** is an experiment made of smaller ones. Suppose Experiment A can turn out in $a$ ways. Suppose also that, whatever happens in A, Experiment B can turn out in $b$ ways. The total number of complete paths is the product of those two counts.

$$
\underbrace{b + b + \cdots + b}_{a \text{ times}} = ab
$$

The sum has one $b$ for each long branch, and multiplying is the quick way to add equal numbers. If a third step always has $c$ outcomes, each circle grows $c$ new branches and we get $abc$. You can continue like this for as many steps as you need.

Check that every first branch has the same number of continuations and that each path describes one distinct result. We'll soon see a case that breaks it.

### Counting steps can happen in any order (note 1.4.2)

"First the shirt, then the trousers" is easy to picture, so we often tell a count as a story in time. The rule doesn't need the story. Put the trousers first and you get $4 \cdot 3 = 12$ again. Two steps may even happen at the same moment, like two dice landing together. "First" and "second" only say in which order *we* count.

### Runners (Example 1.4.3)

Ten people run a race. Everybody finishes and nobody ties, so first, second and third place are clear. How many results are possible for these three places?

Go place by place. Any of the 10 runners can win. The winner can't also come second, so 9 runners are left for second place. After that, 8 are left for third.

$$
10 \cdot 9 \cdot 8 = 720.
$$

You may wonder whether the condition holds, because the first result affects the second. *Who* can come second does depend on who won. *How many* can come second is always 9, and the rule only asks for that number.

You could also begin with third place. It has ten candidates. Second place then has nine and first place has eight. Or picture a gold, a silver and a bronze platform waiting for their runners. Fill them in any order you like, and the product stays 720.

### Chessboard (Example 1.4.4)

To name a unit square on a chessboard, you give its row and its column. There are 8 rows, and each row offers 8 columns. So the board has $8 \cdot 8 = 64$ squares.

How many of them are white? We can avoid checking every individual square in two ways.

- **By symmetry.** Turn the board by a quarter turn. Every white square lands where a black one was, and every black square lands where a white one was. So the two colors must be equally common, with 32 squares each.
- **By multiplication.** Each of the 8 rows contains 4 white squares, and $8 \cdot 4 = 32$.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.3.png" width="1052" alt="A chessboard on the left and a crossword grid on the right"></p>

<p align="center"><em>Every row on the left has the same number of white squares. The rows on the right differ.</em></p>

Compare the board with the crossword on the right (figure 1.3). It has 15 rows and 15 columns. Multiplication still gives the total number of squares, $15 \cdot 15 = 225$. For the white squares it fails. Count along the top row and you find 13 of them. The third row has 15, and the fifth row has only 11. No single number $b$ fits all rows, so we have to go row by row and add. To check the sum, group rows with the same number of white squares. Four rows have eleven and seven rows have thirteen. Two rows have fourteen and two have fifteen.

$$
4\cdot11+7\cdot13+2\cdot14+2\cdot15=193
$$

### Ice cream cones (Example 1.4.5)

You order an ice cream. The cone can be cake or waffle, and the flavor can be chocolate, vanilla or strawberry. That gives $2 \cdot 3 = 6$ possible orders.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.4.png" width="1074" alt="Two trees for the same ice cream order, one starting with the cone and one with the flavor"></p>

<p align="center"><em>The same decision, asked in two different orders.</em></p>

The two trees draw this decision twice (figure 1.4). The letters C, V and S stand for the three flavors. The left tree asks about the cone first and has two branches, each splitting into three. The right tree asks about the flavor first and has three branches, each splitting into two. Both end in 6 circles. "Waffle, then V" on the left and "V, then waffle" on the right are the same ice cream.

Keep this small tree in mind. Later trees will be far too big to draw, and you can still think about them in the same way.

Two details are worth a closer look.

1. **The order of the questions is free.** $2 \cdot 3$ and $3 \cdot 2$ are equal.
2. **Count how many flavors each cone allows.** Suppose waffle cones came with mango, lemon and mint instead of the original flavors. We would still have 6 orders, because each cone still offers 3 flavors. Now suppose the shop refuses to put chocolate on a waffle cone and offers no replacement. The cake branch has 3 ends and the waffle branch has 2. Adding the branches gives $3 + 2 = 5$. In a large problem, exceptions like this can make counting much harder.

#### Two cones in one day

You buy one cone in the afternoon and another in the evening. Each is one of 6 kinds, so there are $6 \cdot 6 = 36$ ordered pairs. For example, (cakeC, waffleV) means chocolate in a cake cone first, then vanilla in a waffle cone.

What if you only care which cones you ate, and not when? It's tempting to say that every pair was counted twice and answer $36/2 = 18$. Let's check by splitting the pairs into two groups.

- **Two different kinds** give $6 \cdot 5 = 30$ ordered pairs. Each combination appears twice, once in each order, so 30 becomes 15.
- **The same kind twice**, gives six more pairs, including (cakeC, cakeC). Swapping two equal cones changes nothing, so each one was listed only once. These stay 6.

The answer is $15 + 6 = 21$. Dividing everything by 2 would have cut those 6 pairs in half as well.

This example also hides a trap for probability. Suppose the 36 ordered pairs are equally likely. Then "one cakeC and one waffleV" has probability $2/36$, because two ordered pairs lead to it. "Two cakeC" has probability $1/36$. So the 21 unordered results are not equally likely, and the naive definition doesn't work on them.

### Subsets (Example 1.4.6)

How many subsets does a three-element set have? Ask of each element, “In or out?” There are three questions with two answers each, so the list below has $2 \cdot 2 \cdot 2 = 8$ subsets.

∅, {1}, {2}, {3}, {1, 2}, {1, 3}, {2, 3}, {1, 2, 3}

If every answer is "out", you get the empty set ∅. If every answer is "in", you get the whole set. Each list of answers builds one subset, and each subset comes from one list of answers. Nothing is missed and nothing is counted twice.

A set with $n$ elements needs $n$ questions, so it has $2^n$ subsets. This explains a number from Example 1.2.3. An event is a subset of the sample space. When we draw one card from a deck, the sample space has 52 outcomes, so we can define $2^{52}$ events. That is about 4.5 quadrillion.

### Sampling with replacement (Theorem 1.4.7)

Many experiments in statistics boil down to drawing from a jar. The jar holds $n$ balls, numbered from 1 to $n$. You draw a ball, note its number and put it back. In **sampling with replacement**, the same ball can be drawn again.

Try it with 3 balls and 2 draws. The first draw has 3 results, and so does the second. Here are the nine records. Each digit reports one draw.

11, 12, 13, 21, 22, 23, 31, 32, 33

Both 12 and 21 are in the list. The records place the same two balls in opposite orders.

With $k$ draws, we multiply $k$ factors, and each of them is $n$.

$$
\underbrace{n \cdot n \cdots n}_{k \text{ draws}} = n^k
$$

Beginners often swap the two letters. The base $n$ is the number of objects you can choose from, and the exponent $k$ is the number of choices you make. For a four-digit code, each slot accepts any of ten digits. Allowing leading zeros gives $10^4 = 10{,}000$ codes. The jar never runs out, so $k$ may be larger than $n$.

### Sampling without replacement (Theorem 1.4.8)

Now keep each ball outside the jar once you have drawn it. In **sampling without replacement**, no ball appears twice. From our list, the three repeated-digit records disappear. That leaves $3 \cdot 2 = 6$.

In general, the first draw has $n$ results, the second has $n-1$, and so on. When you reach draw number $k$, you have already removed $k-1$ balls. So $n-(k-1) = n-k+1$ balls remain, and that is the last factor.

$$
n(n-1)\cdots(n-k+1)
$$

The product has $k$ factors. In the race we fill three places from ten runners. The last factor is $10-3+1 = 8$, as before. For $k = 1$, the product is just $n$.

What if $k$ is larger than $n$? You can't draw 4 different balls from a jar of 3, so the count is 0. The product confirms this because $3 \cdot 2 \cdot 1 \cdot 0 = 0$.

### Permutations and factorials (Example 1.4.9)

Draw all the balls without replacement and write down the numbers as they come. The result is a **permutation**, an arrangement of all the objects in some order. For example, `35124` lists each digit from one through five once.

For a shorter ordered selection, Python uses `perm(n, k)`. It stops after filling $k$ positions. To count full permutations, set $k = n$ in the last formula. The final factor becomes 1.

$$
n! = n(n-1)(n-2)\cdots 1
$$

We read $n!$ as “n factorial.” Three friends can line up for ice cream in $3! = 6$ ways. Ten friends can do it in $10! = 3{,}628{,}800$ ways. We also set $0! = 1$, because the empty arrangement is the only one with no objects.

### The birthday problem (Example 1.4.10)

A room contains $k$ people. How likely is it that two or more of them share a birthday?

We need some assumptions. We leave out February 29, so there are 365 days, and each day is equally likely for each person. We also assume that birthdays are **independent**. The formal definition comes later in the book. For now it means that knowing some birthdays tells you nothing about the others. With twins in the room, this would be false.

**Step 1 · Count everything.** Give each person a day. Two people may get the same day, so we sample from 365 days *with* replacement, $k$ times. There are $365^k$ lists of birthdays. Our assumptions make all these lists equally likely, and that lets us use the naive definition.

**Step 2 · Choose the easier event.** Lists with a match come in too many types. Emma could match Steve, Steve could match Naomi, or the three could share one day while two other people share another. The complement requires every birthday to be different. So we count that.

**Step 3 · Count the complement.** If all days must differ, we sample the days *without* replacement. For $k \le 365$, this gives $365 \cdot 364 \cdots (365-k+1)$ lists.

**Step 4 · Divide, then subtract from one.**

$$
P(\text{no match}) = \frac{365 \cdot 364 \cdots (365-k+1)}{365^k}
$$

$$
P(\text{at least one match}) = 1 - \frac{365 \cdot 364 \cdots (365-k+1)}{365^k}
$$

The numerator counts assignments without replacement. The denominator counts all assignments with replacement. Nobody has changed the birthday model. We simply singled out the lists with no repeats.

Let's try $k = 3$ with a calculator. The first 365 cancels, and we are left with $\frac{364}{365} \cdot \frac{363}{365} \approx 0.992$. The second person has to avoid one day. Given that they succeed, the third person must avoid two. So a match has probability of about 0.008. How large must the group be to reach an even chance?

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.5.png" width="1052" alt="Dots rising in an S shape from 0 to 1 as the group size grows from 1 to 100"></p>

<p align="center"><em>The chance of a shared birthday climbs fast once the group has more than about ten people.</em></p>

Each dot represents a different group size (figure 1.5). The horizontal axis shows the number of people $k$, from 1 to 100. The vertical axis shows the probability of at least one match, and the dashed line marks 0.5. The dots start near 0, climb steeply and flatten out near 1. The first dot above the dashed line belongs to $k = 23$, with a probability of about 0.507. At $k = 57$, the probability is already above 99%.

The right side of the plot can fool you. The dots seem to reach 1, but the probability stays a little below 1 until $k = 366$. Only then are there more people than days, so a match is certain.

Why are 23 people enough? Most of us think of our own birthday, and a match with *that* day is rare. The question allows *any* two people to match. Each of the 23 people can be paired with 22 others. This counts every pair twice, so there are $23 \cdot 22 / 2 = 253$ pairs. Each gives a chance for a coincidence. For two people chosen in advance the probability is just $1/365$. Don't add that chance over all the pairs. If three classmates share a date, their room would be counted several times.

For the class of 23, unequal day probabilities make a match even more likely when everyone still draws independently from the same calendar. The Python lab lets you try this, an extension explored in Problem 62. The idea is also useful outside of parties, and Problems 26 and 27 apply it to statistics and computer science. For instance, a survey that samples with replacement may question the same person twice.

### Labeling objects (note 1.4.11)

In the birthday problem, we treated the people as person 1, person 2 and so on, as if each one had an ID number. Make this a habit. Statistics often draws a sample from a **population**, the full group we want to learn about. Think of every member as having a name or a number, even when the members look alike. For a jar of identical white balls, imagine a tiny number printed on each one.

Labels cost nothing, and they stop you from merging outcomes that are different. Even a famous thinker once fell into that trap.

### Leibniz's mistake (Example 1.4.12)

You roll two independent fair dice. Which sum is more likely, 11 or 12?

Imagine that one die is green and the other orange. By the multiplication rule, there are $6 \cdot 6 = 36$ ordered results, and by symmetry they are equally likely.

| Sum | Results (green, orange) | Probability |
|---|---|---|
| 11 | (5, 6) and (6, 5) | 2/36 = 1/18, about 0.056 |
| 12 | (6, 6) | 1/36, about 0.028 |

So 11 is twice as likely as 12.

The mathematician and philosopher Gottfried Wilhelm Leibniz disagreed. He treated a five with a six as one possibility and two sixes as another. So he called them equally likely. He treated the dice as if nobody could tell them apart, so (5, 6) and (6, 5) became one outcome.

What if the dice really look the same? Then paint them in your mind. Paint doesn't change how dice fall, so the probabilities can't change either. The colors only help you to see that there are two ways to roll an 11.

Two habits protect you from this mistake.

1. Label the objects before you count.
2. Before you divide, ask whether the outcomes you counted are equally likely. Note 1.4.23 in the next part shows how badly this can go wrong.

## Common traps

- **Multiplying when the branches differ.** Add them up instead, as in the crossword.
- **Swapping base and exponent.** In $n^k$, the number of objects $n$ is the base.
- **Dividing a whole list by 2.** This only works if every item was counted exactly twice.
- **Treating lookalikes as one object.** Give dice, balls and coins labels.

## Check yourself

**1.** A café offers 4 breads, 3 fillings and 2 sauces. How many sandwiches are possible with one of each? What if one of the breads is only served with one of the sauces?

<details>
<summary>Answer</summary>

There are $4 \cdot 3 \cdot 2 = 24$ sandwiches. With the restriction, three breads still give $3 \cdot 2 = 6$ sandwiches each, and the special bread gives $3 \cdot 1 = 3$. Adding the branches gives $18 + 3 = 21$.

</details>

**2.** A code has 3 letters from an alphabet of 26. How many codes exist if letters may repeat? How many if they may not?

<details>
<summary>Answer</summary>

With replacement we get $26^3 = 17{,}576$. Without repeats, it is $26 \cdot 25 \cdot 24 = 15{,}600$.

</details>

**3.** You roll two dice. Which sum is more likely, 2 or 3?

<details>
<summary>Answer</summary>

A sum of 3 is twice as likely. It comes from (1, 2) and (2, 1), while a sum of 2 needs (1, 1).

</details>

**4.** Four people are in a room. How would you find the probability that at least two share a birthday?

<details>
<summary>Answer</summary>

Count the lists with four different days, divide by all lists, and subtract from 1.

This gives $1 - \frac{365 \cdot 364 \cdot 363 \cdot 362}{365^4} \approx 0.016$.

</details>

## Summary

When a process has several steps, and each step always offers the same number of options, we multiply. Drawing with replacement gives $n^k$ results, and drawing without replacement gives $n(n-1)\cdots(n-k+1)$. Together they solve the birthday problem. Leibniz's dice remind us to label objects and to check that outcomes are equally likely.

In a race, changing the order changes the podium. For a committee or a hand of cards the same members can be listed in any order. Next, we'll count too much on purpose and then correct the result.

[Chapter guide](README.md) · [← Sample spaces](01-sample-spaces.md) · [Next · Overcounting →](03-overcounting.md)
