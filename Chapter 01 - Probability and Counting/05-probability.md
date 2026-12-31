[Chapter guide](README.md) · [← Story proofs](04-story-proofs.md) · **05 of 05** · [Python lab →](01_Probability_and_Counting.ipynb)

# When outcomes have different chances

In the first lesson you had a $1/9$ chance of drawing the center pebble. Suppose you double its weight and leave the other eight alone. You still have nine pebbles, and the center still belongs to both $A$ and $B$. What's your chance of drawing it now?

## 1.6 Non-naive definition of probability

### From pebble counts to probability mass

Use the bag from [the first lesson](01-sample-spaces.md). Number the pebbles across each row from the top left. Each pebble has one unit of mass except the center pebble, 5, which has two. The total mass is $8\cdot1+2=10$ units.

In this model a pebble's chance of coming out is its share of the total mass. Pebble 5 now has probability $2/10=1/5$. Each of the others has probability $1/10$.

| Part of the bag | Labels | Units of mass | Probability |
|---|---|---:|---:|
| $A$ alone | 1, 2, 3, 4 | 4 | $4/10$ |
| Both $A$ and $B$ | 5 | 2 | $2/10$ |
| $B$ alone | 6, 8, 9 | 3 | $3/10$ |
| Neither | 7 | 1 | $1/10$ |

Each pebble appears in one row, so the rows form a **partition**. To find the chance of $A$, take the first two rows. They hold five pebbles with six units of mass between them.

$$
P(A)=\frac{4+2}{10}=\frac{3}{5}.
$$

Dividing the pebble counts would give $5/9$, the answer for the original bag.

For a finite bag, let $w_s$ be the weight of pebble $s$. Assume the weights are nonnegative and at least one is positive. Add the weights of the pebbles inside $A$, then divide by the total weight of the bag.

$$
P(A)=\frac{\sum_{s\in A}w_s}{\sum_{s\in S}w_s}.
$$

The symbol $\sum$ means to add one weight for each label in the indicated set. If every weight is 1, the two sums count the pebbles and we recover the naive definition.

You could model the new bag with ten equally likely tickets. Write 5 on two tickets and each other label on one ticket. If you draw one ticket, you have two ways to see a 5. This works for weights you can represent with a finite pile of tickets. The rules below also cover probabilities you can't represent that way.

### What a probability function does

An event is a set of outcomes. A **probability function** $P$ assigns a number between 0 and 1, inclusive, to each event. For example, $A\cap B$ is the set $\lbrace5\rbrace$, and $P(A\cap B)$ is the number $1/5$.

An **axiom** is a rule we use as a starting point. A probability space specifies the sample space $S$, the events we're considering and a probability function $P$. In this chapter we use two axioms, with $0\le P(A)\le1$ already part of the definition.

**1. The impossible event has probability 0 and the whole sample space has probability 1.**

$$
P(\varnothing)=0,\qquad P(S)=1.
$$

No outcome belongs to the empty set $\varnothing$. Every possible outcome belongs to $S$.

**2. Add the probabilities of events that can't happen together.** Suppose $A_1,A_2,\ldots$ are pairwise disjoint. That means no outcome belongs to two different events on the list. Then

$$
P\left(\bigcup_{j=1}^{\infty}A_j\right)
=\sum_{j=1}^{\infty}P(A_j).
$$

The union on the left means at least one of the events occurs. On the right, the index $j$ runs down the list as you add their probabilities. This rule is **countable additivity**. It covers finite lists too. Fill any remaining places with empty events, each with probability 0.

Try adding the masses of $A$ and $B$ in the table. You get $6+5=11$ units in a bag with only ten. Both counts included pebble 5. The four rows have no overlap, so you can add $4+2+3+1=10$ without repeating any mass.

### Beyond a finite bag

Flip a fair coin independently until the first head. You could see `H` on your first flip, `TH` on the first two flips or `TTH` on the first three. Each successive outcome has half the probability of the previous one. The first three probabilities add to

$$
\frac{1}{2}+\frac{1}{4}+\frac{1}{8}=\frac{7}{8}.
$$

The remaining $1/8$ is the probability of starting with `TTT`. Each additional flip halves the chance of getting only tails. After $m$ flips, the chance of still waiting for a head is $1/2^m$. The chance of seeing a head by then is $1-1/2^m$. As $m$ grows, the remainder tends to zero, so the probabilities on this infinite list add up to 1.

Could you give every outcome on a countably infinite list the same probability? Any positive value would eventually put the sum above 1. For instance, a probability of $1/100$ each would give the first 101 outcomes a total of $101/100$. If each outcome had probability 0, countable additivity would give the whole list probability 0.

Now choose a point uniformly on a sheet of paper. Imagine spreading a thin layer of material evenly over the sheet. A region covering half the sheet has half the mass. Any single point has zero area and probability 0, even though you do pick a point. The points on the sheet form an uncountable set. Countable additivity covers lists of events, so it doesn't tell you to add the probabilities of all those individual points.

### Two ways to interpret a probability

A **frequentist** interpretation connects probability to the fraction of times an event occurs in repeated trials under the same conditions. For a fair coin tossed independently, a probability of $1/2$ for heads describes the long-run fraction of heads. You could still see seven heads in ten flips.

A **Bayesian** interpretation expresses how strongly the available information supports a proposition. You might assign a probability to a candidate winning tomorrow's election, even though you can't repeat that election under identical conditions. A new poll could change your assessment.

Both interpretations use the same rules for combining events.

### Three consequences of the axioms

#### 1. The complement rule

Every outcome belongs to $A$ or its complement $A^c$. The two sets are disjoint and together cover $S$, so

$$
P(A)+P(A^c)=P(S)=1.
$$

Subtract $P(A)$ from both sides.

$$
P(A^c)=1-P(A).
$$

For the weighted bag, $P(A^c)=1-6/10=4/10$. You can check by adding the last two rows of the table. The same rule lets you subtract the chance of *no* birthday match from 1 even when dates have different probabilities. You'd need to recalculate the chance of no match under the new calendar.

#### 2. A more restrictive event can't be more likely

Suppose $A\subseteq B$. Picture a small circle inside a larger one. The larger circle consists of $A$ and the part of $B$ outside $A$, which we write as $B\cap A^c$. Those parts are disjoint, so

$$
P(B)=P(A)+P(B\cap A^c)\ge P(A).
$$

The extra part has a nonnegative probability. This property is **monotonicity**. The inequality is strict exactly when the extra part has positive probability.

For example, draw a card from a well-shuffled 52-card deck. Let $A$ mean the ace of hearts and $B$ any heart. The ace of hearts has probability $1/52$. The twelve other hearts contribute $12/52$, giving $P(B)=13/52=1/4$.

#### 3. The addition rule for overlapping events

Return to the original outlines in the weighted bag. To get $A\cup B$, take all of $A$ and add only the part of $B$ outside $A$. These pieces are disjoint.

$$
P(A\cup B)=P(A)+P(B\cap A^c).
$$

To find the second term, split $B$ into the part it shares with $A$ and the part it doesn't.

$$
P(B)=P(A\cap B)+P(B\cap A^c).
$$

Subtract the shared part to get $P(B\cap A^c)=P(B)-P(A\cap B)$. Substitute this into the first equation. This gives the **addition rule**.

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

In the bag, $A$ has six units and $B$ has five. Adding them counts the center pebble twice. Remove one copy of its two units.

$$
P(A\cup B)=\frac{6}{10}+\frac{5}{10}-\frac{2}{10}=\frac{9}{10}.
$$

You can check the result against the last row of the table. Only pebble 7 lies outside both outlines, and it has the missing tenth.

### Inclusion–exclusion for three or more events

Add an event $C$. For an outcome that belongs to all three events, follow its contribution to the sum.

1. Adding $P(A)$, $P(B)$ and $P(C)$ counts it three times.
2. Subtracting the three pairwise overlaps removes all three copies.
3. Adding the triple overlap puts back one copy.

An outcome in exactly two events gets counted twice and subtracted once. An outcome in just one event contributes once from the start. This gives **inclusion–exclusion** for three events.

```math
\begin{aligned}
P(A\cup B\cup C)
 &= P(A)+P(B)+P(C) \\
 &\quad-P(A\cap B)-P(A\cap C)-P(B\cap C)\\
 &\quad+P(A\cap B\cap C).
\end{aligned}
```

Try $C=\lbrace5\rbrace$ in the weighted bag. Since 5 already belongs to both $A$ and $B$, adding $C$ should leave the union unchanged. The new event adds two units. The two new pairwise intersections remove two units each. The triple intersection restores two.

$$
P(A\cup B\cup C)=\frac{9+2-2-2+2}{10}=\frac{9}{10}.
$$

For $n$ events, add the individual probabilities, subtract the pairwise intersections, add the triple intersections and keep alternating until you've used the intersection of all $n$ events.

```math
\begin{aligned}
P\left(\bigcup_{i=1}^{n} A_i\right)
 &= \sum_i P(A_i)
 -\sum_{i \lt j}P(A_i\cap A_j) \\
 &\quad+\sum_{i \lt j \lt k}P(A_i\cap A_j\cap A_k)\\
 &\quad-\cdots+(-1)^{n+1}P(A_1\cap\cdots\cap A_n).
\end{aligned}
```

The indices $i,j,k$ label events from 1 to $n$. Requiring $i\lt j$ counts each pair once, and $i\lt j\lt k$ does the same for triples. Stop at the term for your number of events. The last sign is positive for odd $n$ and negative for even $n$.

Why do the signs work for any number of events? Suppose an outcome belongs to exactly $m\ge1$ of them. Of those $m$ events, you can choose two in $\binom{m}{2}$ ways, three in $\binom{m}{3}$ ways and so on. In the alternating sum the outcome counts

$$
\sum_{r=1}^{m}(-1)^{r+1}\binom{m}{r}
$$

times. The binomial theorem gives $(1-1)^m=\sum_{r=0}^{m}(-1)^r\binom{m}{r}=0$. The term with $r=0$ is 1, so the rest sum to $-1$. Reversing their signs gives 1, exactly the contribution we want. Outcomes outside the union contribute zero.

Before you calculate all the intersections, see if you can count the complement more easily. If intersections of the same size have the same probability, you can also group them, as in the next game.

## De Montmort's matching problem · Example 1.6.4

In 1708 Pierre Rémond de Montmort posed a question about a matching game. Number $n$ cards from 1 to $n$ and shuffle them so that every order is equally likely. Turn them over one at a time while calling out the positions. You win if any card agrees with the position you call. How often do you win?

### Play with three cards

Compare each shuffle with the order `1 2 3`.

| Order | Matching positions | Result |
|---|---|---|
| `1 2 3` | All three | Win |
| `1 3 2` | First | Win |
| `2 1 3` | Third | Win |
| `2 3 1` | None | Lose |
| `3 1 2` | None | Lose |
| `3 2 1` | Second | Win |

Four of the six shuffles win, so the probability is $4/6=2/3$. An order with no matches is a **derangement**. There are two here.

The top row has three matching positions and earns one win. And no row has exactly two matches. Once you place two cards in their own positions, the third must go in its own position too. Knowing which cards match can change the chance of another match.

### Fix one position, then several

Let $A_i$ mean that card $i$ appears at position $i$. The event of winning is $A_1\cup\cdots\cup A_n$.

There are $n!$ equally likely orders. Fix card $i$ at position $i$ and you can arrange the remaining cards in $(n-1)!$ ways. Since $n!=n(n-1)!$,

$$
P(A_i)=\frac{(n-1)!}{n!}=\frac{1}{n}.
$$

This agrees with symmetry. Card $i$ has the same chance of occupying any of the $n$ positions. For two specified positions $i\ne j$, fix both cards and arrange the other $n-2$.

$$
P(A_i\cap A_j)=\frac{(n-2)!}{n!}=\frac{1}{n(n-1)}.
$$

Three specified matches leave $(n-3)!$ arrangements. For any $r$ specified positions, with $1\le r\le n$, you can arrange the remaining $n-r$ cards in $(n-r)!$ ways. This allows extra matches. For example, fixing cards 1 and 2 in the three-card game includes the all-matching row.

### Combine the overlaps

There are $\binom{n}{r}$ ways to choose $r$ positions. Each choice gives an intersection with probability $(n-r)!/n!$. Multiply to add up all intersections of that size, before applying the sign.

$$
\binom{n}{r}\frac{(n-r)!}{n!}
=\frac{n!}{r!(n-r)!}\frac{(n-r)!}{n!}
=\frac{1}{r!}.
$$

The factors $n!$ and $(n-r)!$ cancel. For instance, in a four-card deck there are six pairs of positions and each pair matches with probability $1/12$. Together they contribute $6/12=1/2=1/2!$, which we subtract.

Apply the alternating signs from inclusion–exclusion. For a deck of $n$ cards, the exact probability is

$$
P(\text{win})=\sum_{r=1}^{n}\frac{(-1)^{r+1}}{r!}
=1-\frac{1}{2!}+\frac{1}{3!}-\cdots+\frac{(-1)^{n+1}}{n!}.
$$

For three cards, stop at $1-1/2+1/6=2/3$. That agrees with the table. For four cards, subtract one more term. You get $2/3-1/24=15/24=5/8$. The Python lab checks this by listing all 24 shuffles.

### Why doesn't a large deck make winning certain?

A bigger deck gives you more positions to match, and each position has a smaller chance of matching. The individual probabilities add up to $n\cdot(1/n)=1$ for every deck size. That sum counts a shuffle once for each match, even though a shuffle with several matches earns just one win.

Each new correction is the previous one divided by the next integer, with the sign reversed. Going from four cards to five adds just $1/5!=1/120$. To see where the probability settles, compare the winning sum with the series for $1/e$, where $e$ is the base of natural logarithms.

$$
e^{-1}=1-\frac{1}{1!}+\frac{1}{2!}-\frac{1}{3!}+\cdots.
$$

Subtract this series from 1. The first 1 cancels and each remaining sign reverses. You get the winning sum continued indefinitely, so

$$
\lim_{n\to\infty}P(\text{win with }n\text{ cards})=1-\frac{1}{e}\approx0.6321.
$$

The finite sum gives the exact answer for a particular deck. For a large deck, about 63.21% is a close approximation.

## 1.7 Recap

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.7.png" width="1064" alt="An arrow labeled P connects descriptions of events to their probabilities, including the complement and union rules."></p>

<p align="center"><em>Read each row from the event on the left to its probability on the right.</em></p>

In figure 1.7 the note on the left stands for a question about the outcome. The arrow applies $P$ and the calculator stands for the resulting number. The 3.14 on the display is decoration. A probability can't exceed 1.

Try the rows with the three-card game. Let $A$ mean a match in position 1 and $B$ a match in position 2.

| Event | Probability | How to check it in the table |
|---|---|---|
| $A$, whether or not $B$ occurs | $P(A)=2/6=1/3$ | Two rows start with 1. |
| The first card misses | $P(A^c)=1-1/3=2/3$ | Four rows start with 2 or 3. |
| Both match | $P(A\cap B)=1/6$ | Only `1 2 3` qualifies. |
| At least one of the first two matches | $P(A\cup B)=2/6+2/6-1/6=3/6$ | Count the all-matching row once. |
| Some order appears | $P(S)=1$ | All six rows qualify. |

For a new problem, try these questions in order.

1. What does one outcome look like? Label the objects and write down a complete result.
2. Which outcomes count as a success? Translate words like “at least one,” “both” or “neither.” Consider the complement if the successful cases overlap.
3. Do the outcomes have equal chances? Check the symmetry or the sampling method. For unequal chances, add the relevant probability masses.
4. How can you count the results? Multiply along a tree with equal numbers of choices at each stage, add disjoint cases or divide by a known repetition factor. For overlapping cases, try inclusion–exclusion.
5. Can you check a small case? List all the outcomes or simulate the experiment. Make sure a trial with several matches earns just one win if that's the rule.

### Check yourself

Shuffle four numbered cards so that every order is equally likely. You earn one point if at least one of the first two cards matches its own position. You still earn just one point if both match. How often do you score?

<details>
<summary>Work through the overlap</summary>

Each of the first two positions matches with probability $1/4$. For both to match, fix the first two cards. The last two can go in either order, so the intersection has probability $2!/4!=2/24=1/12$.

Add the chances for the two positions and subtract the shared cases once.

$$
P(A_1\cup A_2)=\frac{1}{4}+\frac{1}{4}-\frac{1}{12}
=\frac{3+3-1}{12}=\frac{5}{12}.
$$

That's 10 of 24 shuffles. If all four positions counted, 15 shuffles would win. Every shuffle that wins the restricted game also wins the full game. By monotonicity the restricted game can't have a higher chance of winning.

</details>

In the [Python lab](01_Probability_and_Counting.ipynb), start with four cards and check that the full game gives 15 wins in 24 shuffles. Then try a larger deck and compare the simulated fraction of wins with the exact sum.

[Chapter guide](README.md) · [← Story proofs](04-story-proofs.md) · [Python lab →](01_Probability_and_Counting.ipynb)
