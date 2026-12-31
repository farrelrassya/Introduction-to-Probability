[Chapter guide](README.md) · [← Story proofs](04-story-proofs.md) · **05 of 05** · [Python lab →](01_Probability_and_Counting.ipynb)

# When outcomes have different chances

In the first lesson, the center pebble belonged to both A and B. Imagine making that pebble twice as heavy as each of the others. The outlines don't move. The sets don't change. Should the probability of drawing the center pebble stay the same?

This lesson gives you a way to handle unequal chances and a way to count a win even when several things can make you win at once.

## 1.6 Non-naive definition of probability

### Replace the count with a share of the mass

Use the nine pebbles from [the first lesson](01-sample-spaces.md). Label them across each row, starting at the top left. In this example every pebble has one unit of mass except the center pebble, which has two. That makes ten units altogether.

| Part of the bag | Labels | Units of mass | Chance of landing there |
|---|---|---:|---:|
| A alone | 1, 2, 3, 4 | 4 | $4/10$ |
| Both A and B | 5 | 2 | $2/10$ |
| B alone | 6, 8, 9 | 3 | $3/10$ |
| Neither | 7 | 1 | $1/10$ |

The rows form a **partition**. Each pebble belongs to one row. To find the chance of A, add the first two rows. They carry six units, so $P(A)=6/10=3/5$. Simply dividing the number of pebbles in A by the number in the bag would give $5/9$. That calculation describes the equal-mass bag we started with.

The change is subtle. You can still use counting if you make ten equally likely tickets, put the center pebble's label on two of them, and put each other label on one. The tickets are equally likely. The labels you read from those tickets have different chances. This trick is useful for simple weights, but we want rules that also work when no finite pile of tickets can represent the model exactly.

### What a probability function has to do

A **probability function** $P$ accepts an event and assigns it a real number between zero and one, inclusive. The event is a set. Its probability is a number. You can take the union of two sets, and you can add two numbers. The next rules tell you when those two operations describe the same calculation.

An **axiom** is a rule we take as a starting point. For this chapter a probability space consists of a sample space $S$ together with a function $P$ on its events satisfying two axioms.

**First, give the impossible event no mass and the whole sample space all the mass.**

$$
P(\varnothing)=0,\qquad P(S)=1.
$$

The symbol $\varnothing$ means the empty set. It has no possible outcomes. The sample space includes every outcome the experiment can produce.

**Second, add the chances of events that cannot occur together.** Suppose the events $A_1,A_2,\ldots$ are pairwise disjoint. That means no outcome belongs to two different events on the list. Then

$$
P\left(\bigcup_{j=1}^{\infty} A_j\right)=
\sum_{j=1}^{\infty} P(A_j).
$$

The big union on the left asks whether at least one listed event occurred. The sum on the right adds their individual probabilities. The index $j$ runs down the list. You can use the same rule for a finite list by filling the remaining positions with empty events. This rule is called **countable additivity**.

Why require disjointness? In the bag, adding the masses of A and B directly gives eleven units, even though the entire bag contains only ten. The center pebble made two appearances in that sum. Add the separate rows of the table instead, and no mass is repeated.

### Beyond a finite bag

Imagine a numbered list of possible outcomes. Put half the total mass on the first, half of what remains on the second, and keep going. The first three outcomes carry $1/2+1/4+1/8=7/8$. The unassigned mass after $m$ steps is $1/2^m$. As the list grows, that remainder approaches zero. The whole list therefore has mass one.

Could you use the same positive mass for *every* outcome on an infinite list? Take enough outcomes and you would exceed one. Using zero for each outcome would give zero for the entire list by countable additivity. These two failures explain why counting equally weighted pebbles cannot handle this experiment.

For a point chosen uniformly on a sheet of paper, picture a thin layer of material spread evenly over the surface. A region covering half the sheet receives half the mass. A single point has zero area even though the experiment returns a point somewhere. The axiom above adds a finite or countably infinite list of events. It doesn't instruct you to sum over every point of a continuous region.

### Two ways to read the number

A **frequentist** interpretation connects probability to the proportion of repetitions on which an event occurs under the same conditions. Imagine tossing the same fair coin again and again. The claim that heads has probability one half describes what fraction of flips you expect to see come up heads over a long run. It doesn't promise a perfectly balanced short run.

A **Bayesian** interpretation expresses how strongly the information you have supports a proposition. You could assign a chance to a particular candidate winning tomorrow's election, even though you can't repeat that very election under identical conditions. New information could change the assessment.

The axioms don't pick an interpretation for you. The following arguments depend on the rules for combining events, so you can use them under either reading.

### Three consequences of the axioms

#### 1. Find the chance of the opposite event

Every draw lands in $A$ or in its complement $A^c$. These events are disjoint and cover the bag. Add their probabilities and use the first axiom.

$$
P(A)+P(A^c)=P(S)=1.
$$

Subtract the probability of the event to obtain

$$
P(A^c)=1-P(A).
$$

In the weighted example, A has six of the ten units. The remaining four units lie outside it. The shortcut that helped us count birthday matches works even with unequal chances. What changes is the calculation of the chance of *no* match.

#### 2. A more restrictive event cannot be more likely

Suppose $A\subseteq B$. For this argument, imagine a small circle entirely inside a larger circle. Split the larger circle into the inside of the small one and the ring that remains. The ring is $B\cap A^c$. Those parts are disjoint, so

$$
P(B)=P(A)+P(B\cap A^c)\ge P(A).
$$

The inequality follows because the extra part has nonnegative probability. This property is called **monotonicity**. For a card draw, “ace of hearts” implies “heart.” The other hearts supply the extra probability. The inequality is strict only if the extra part has positive probability.

#### 3. Correct for the shared part

Now let the events overlap. To find the probability of their union, take all of A and add just the part of B outside A. The two contributions are disjoint.

$$
P(A\cup B)=P(A)+P(B\cap A^c).
$$

How do we find the second quantity from information we already have? Split B at the boundary of A. Each outcome in B lies either inside A or outside it, which gives

$$
P(B)=P(A\cap B)+P(B\cap A^c).
$$

Solve the second equality for the part outside A and put it into the first. The result is the **addition rule** for two events.

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

Try it with the weighted bag. A carries six units and B carries five. The two shared units must be removed once.

$$
P(A\cup B)=\frac{6}{10}+\frac{5}{10}-\frac{2}{10}=\frac{9}{10}.
$$

Look at the last row of the table. It gives another check. The one unit outside both events accounts for exactly the missing tenth.

### Inclusion–exclusion for three events

Add a third event C. Picture three overlapping circles. Choose an outcome in the very center and follow how often you count it.

- Adding the three individual probabilities uses its mass three times.
- Subtracting every pairwise overlap takes its mass away three times. At this point you've lost it completely.
- Adding the triple overlap restores its mass once.

An outcome in exactly two events gets counted twice and subtracted once. An outcome in just one event is already correct after the first step. That's why **inclusion–exclusion** alternates between adding and subtracting.

```math
\begin{aligned}
P(A\cup B\cup C)
 &= P(A)+P(B)+P(C) \\
 &\quad-P(A\cap B)-P(A\cap C)-P(B\cap C)\\
 &\quad+P(A\cap B\cap C).
\end{aligned}
```

For a concrete check, make a third event in the weighted bag that contains **only the center pebble**. It lies in both existing events, so the union should stay exactly the same. Adding C puts in two units. Subtracting the two new pair intersections removes four units. Restoring the triple overlap puts two back. The net change is zero.

For $n$ events, add the singles, subtract all distinct pairs, add all distinct triples and continue through the intersection of the entire list.

```math
\begin{aligned}
P\left(\bigcup_{i=1}^{n} A_i\right)
 &= \sum_i P(A_i)
 -\sum_{i \lt j}P(A_i\cap A_j) \\
 &\quad+\sum_{i \lt j \lt k}P(A_i\cap A_j\cap A_k)\\
 &\quad-\cdots+(-1)^{n+1}P(A_1\cap\cdots\cap A_n).
\end{aligned}
```

The indices $i,j,k$ identify events. The condition $i \lt j$ keeps each pair once, and the same idea keeps each triple once. The last sign is positive for an odd number of events and negative for an even number.

This can be a long calculation. First ask whether the complement is easier. Then ask whether different intersections of the same size have the same probability. The next example shows why symmetry can save so much work.

## De Montmort’s matching problem · Example 1.6.4

The chapter traces this game to a question Pierre Rémond de Montmort posed in 1708. Write the numbers from one through $n$ on separate cards. Shuffle so that every order has the same chance. Turn the cards over while calling the positions aloud. You win as soon as a label agrees with the position you call.

### Play with a tiny deck

For three cards, every possible order fits in a small table. Compare each row with the reference order `1 2 3`.

| Order | Matching positions | Result |
|---|---|---|
| `1 2 3` | All three | Win |
| `1 3 2` | First | Win |
| `2 1 3` | Third | Win |
| `2 3 1` | None | Lose |
| `3 1 2` | None | Lose |
| `3 2 1` | Second | Win |

Four of the six shuffles win. That gives $4/6=2/3$. An order with no matches is called a **derangement**. Notice the top row. It contains three matches but contributes one win. Any calculation that counts it three times is answering a different question.

Is it possible to match exactly two positions in this table? Once two cards are in their proper places the last card has nowhere else to go. It must also match. This is a warning against treating the position tests as unrelated coin flips.

### Look at one position, then at several

Let $A_i$ mean that card $i$ appears at position $i$. The win event is the union of these events. There are $n!$ equally likely orders. For one particular match, fix its card and arrange all the remaining cards freely. That gives

$$
P(A_i)=\frac{(n-1)!}{n!}=\frac{1}{n}.
$$

You could also see this by symmetry. The card is equally likely to occupy any position. For two specified matches at distinct positions, fix two cards. That leaves two fewer cards to arrange.

$$
P(A_i\cap A_j)=\frac{(n-2)!}{n!}=\frac{1}{n(n-1)}.
$$

For three specified matches, the numerator becomes $(n-3)!$. The pattern continues. If you insist on $r$ particular matches, you can still permute the $n-r$ remaining cards freely. Other matches are allowed. This is a count of orders with *at least those specified matches*.

### Combine the overlaps

There are $\binom{n}{r}$ ways to choose the positions to fix. Every such choice leaves the same number of arrangements. The total contribution at that stage, before choosing the sign, is

$$
\binom{n}{r}\frac{(n-r)!}{n!}
=\frac{n!}{r!(n-r)!}\frac{(n-r)!}{n!}
=\frac{1}{r!}.
$$

This cancellation is the payoff for using symmetry. Instead of visiting each group of positions separately, we need one number for each group size. Apply the alternating signs and we get the exact probability of winning.

$$
P(\text{win})=\sum_{r=1}^{n}\frac{(-1)^{r+1}}{r!}
=1-\frac{1}{2!}+\frac{1}{3!}-\cdots+\frac{(-1)^{n+1}}{n!}.
$$

For the small deck the sum stops after the third term. It gives $1-1/2+1/6=2/3$, the same answer as the table. For four cards we subtract one more term. That gives $2/3-1/24=5/8$, the fraction the Python lab finds by listing all the shuffles.

### Why doesn't the chance approach certainty?

A larger deck offers more positions to match. At the same time the chance at any single position shrinks. The sum of the individual chances stays at one. It counts a shuffle once for *each* match, so it cannot by itself tell you the probability of a win.

The correction terms explain where the probability settles. Each new term has a factorial in the denominator, so the changes get small very quickly. Compare the expression above with the following series for the reciprocal of $e$, the base of natural logarithms.

$$
e^{-1}=1-\frac{1}{1!}+\frac{1}{2!}-\frac{1}{3!}+\cdots.
$$

Subtract that series from one. What remains is the winning sum continued indefinitely. The probability therefore approaches $1-1/e$, about 0.6321. The finite sum is the exact answer for a given deck. The limit is a convenient approximation for a large deck.

## 1.7 Recap

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.7.png" width="1064" alt="An arrow labeled P connects descriptions of events to their probabilities, including the complement and union rules."></p>

<p align="center"><em>Start with a description on the left. Apply the probability rule to reach a number on the right.</em></p>

The note on the left of the diagram (figure 1.7) stands for the question you ask about the outcome. The calculator on the right stands for the number you assign. The arrow between them applies the probability function. The 3.14 on the calculator is decoration. A probability can never exceed one.

Follow the rows with the matching game in mind. Take A to mean a match in the first position and B a match in the second. The first row asks for $P(A)$ whether or not B also happens. The next gives the chance that the first card misses. The intersection asks for both matches. The union accepts either match and subtracts the shared cases once. Finally, some order must appear, so the whole sample space gets probability one.

Here is a practical order for solving a new question.

1. **Name one outcome.** Write down what information you need to keep. Label objects before you decide which distinctions can safely be removed.
2. **Define the event.** Translate “at least one,” “both,” or “neither” into a test. Try its complement if the test creates many overlapping cases.
3. **Check equal chances.** Symmetry or the sampling design may justify counting. Otherwise add the appropriate probability masses.
4. **Choose a counting method.** Multiply along a path, add disjoint alternatives, or divide out a known repetition factor. When overlaps vary, check whether inclusion–exclusion simplifies.
5. **Test a small case.** List all the outcomes or simulate the experiment. Check that you scored the event once per trial.

### Check yourself

A game pays a single point if either of the first two cards in a shuffled four-card deck matches its own position. How often do you earn a point?

<details>
<summary>Work through the overlap</summary>

Each position matches with probability $1/4$. To match both, fix the first two cards and let the others trade places freely. There are two favorable orders among 24. The intersection therefore has probability $1/12$.

This gives $P(A_1\cup A_2)=\frac{1}{4}+\frac{1}{4}-\frac{1}{12}=\frac{5}{12}$.

A point is less likely than when the whole deck counts. The restricted win event is a subset of the full win event, exactly as monotonicity predicts.

</details>

The [Python lab](01_Probability_and_Counting.ipynb) now lets you run this reasoning at a scale where exhaustive lists become impractical. Start with the small deck. Only after you understand what earns a win should you increase the deck size.

[Chapter guide](README.md) · [← Story proofs](04-story-proofs.md) · [Python lab →](01_Probability_and_Counting.ipynb)
