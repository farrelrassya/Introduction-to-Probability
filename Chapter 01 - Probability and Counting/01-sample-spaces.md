[Chapter guide](README.md) · **01 of 05** · [Next · Multiplication rule →](02-multiplication.md)

# From a question to a probability

Two classmates discover they share a birthday. Before deciding how surprising that is, think about how you found the pair.

If you picked those two classmates in advance, you made one comparison. If you asked everyone in the room to call out a birthday, *any* pair could have caught your attention. The dates you heard might be the same in both cases. The chances of hearing a match are quite different.

## 1.1 Why study probability?

Suppose a coin lands heads five times in a row. A friend says tails is due. Another thinks the coin favors heads.

Suppose the coin is fair and the flips are independent. Fairness gives tails a $1/2$ chance on each flip. Independence means the earlier flips leave that chance unchanged, even after five heads.

Suppose you decide to watch the next five flips. What's the chance they'll all be heads? Each flip has two equally likely results and only one keeps the run going. Multiply by $1/2$ for each flip.

$$
P(\text{five heads})=\frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{32}.
$$

A fair coin can produce that run. If you're unsure the coin is fair, the streak gives you a reason to compare it with other models. On its own it can't tell you how the coin works.

A **probability model** describes what can happen and how likely each event is. We write $P(A)$ for the probability that event $A$ occurs. For instance, you can work out the chance of drawing an ace before you turn over a card, even though you don't know which card you'll see.

### Where the uncertainty comes from

In a game you might shuffle a deck to introduce uncertainty. In a weather forecast you're trying to describe uncertainty that's already there.

| Field | A question you could ask |
|---|---|
| Statistics | How much might an estimate change if you took a new sample from the same population? |
| Physics | What results might a quantum measurement give? How do large groups of moving particles behave? |
| Biology | Which variants could a child inherit from each parent? How would a mutation affect the possibilities? |
| Computer science | How often does a randomized algorithm run slowly? Could a simpler randomized method work reliably? |
| Weather | Among days with a 30% chance of rain in the forecast, how often does it rain? |
| Games of chance | Does a bet on 11 have the same chance of winning as a bet on 12? |
| Finance | If a future payment depends on a price, how do different paths for that price affect the payment's value? |
| Political science | How much might a new sample change a poll? How unusual is a district map among maps drawn under the same rules? |
| Medicine | In a randomized study, how much of the difference between groups could arise by chance? |
| Everyday decisions | How surprising is a coincidence once you count the opportunities to notice it? |

Consider the medical study. If people with more severe symptoms tend to volunteer for treatment, they may start out sicker than the comparison group. A difference at the end could reflect that initial gap. Assigning treatment at random prevents volunteers from choosing their group. The groups can still differ by chance, and the assignment rule lets you study how large those differences might be.

### How to check a result

**Simulate the experiment.** Write down how to run one trial and what earns a success. Repeat it under the same rules. Divide the number of successes by the number of trials to estimate the probability. For example, if 28 of 100 simulated days are rainy, the estimate is $28/100=0.28$. If your model left out a possible outcome, running more trials won't put it back.

**Check the assumptions.** The book calls common traps *biohazards*. One arises when you list “a match” and “no match” and give each a probability of $1/2$ because there are two answers. Try that reasoning on a class of one.

**Try the extremes.** One person has nobody to match. With 366 people and only 365 possible dates, someone must share a birthday. A proposed formula should give 0 in the first case and 1 in the second. Passing these checks still leaves you with the job of explaining why it works in between.

A small case can also reveal a mistake in a simulation. For example, does your code count a room with three people born on May 1 as one room with a match, or as three matching pairs?

## 1.2 Sample spaces and Pebble World

Draw one card from a deck. The draw is an **experiment**. The ace of hearts is one possible **outcome**. Drawing *an ace* is an **event** that includes four possible outcomes.

- The **sample space** $S$ is the set of all possible outcomes.
- We write $s\in S$ to say that the outcome $s$ belongs to $S$.
- An event $A$ is a subset of $S$, written $A\subseteq S$.
- Once you see the outcome $s_{\text{actual}}$, you can tell whether $A$ occurred. It did if and only if $s_{\text{actual}}\in A$.

You can name the events before drawing. A single card can satisfy several descriptions at once. The ace of hearts is an ace, a red card and a heart.

### Reading the pebble diagram

For a finite sample space, imagine a bag with one pebble for each outcome. Draw one pebble. In this model each pebble's share of the total mass gives its chance of coming out. We can give all pebbles the same mass or make some heavier than others.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.1.png" width="996" alt="Nine pebbles in three rows. The solid boundary of A and dashed boundary of B share the center pebble."></p>

<p align="center"><em>Trace the two outlines. Which pebble lies inside both?</em></p>

The frame in figure 1.1 represents the whole bag. Number the pebbles from left to right across each row, starting with 1 at the top left. The solid line encloses the top row and the first two pebbles in the middle row. The dashed line encloses the lower-right block. With the labels from the Python notebook, these events are

$$
A=\lbrace 1,2,3,4,5\rbrace,\qquad B=\lbrace 5,6,8,9\rbrace.
$$

The **union** $A\cup B$ includes any pebble inside either outline, including the center pebble, 5. The **intersection** $A\cap B$ contains only 5. The **complement** $A^c$ consists of the pebbles in $S$ outside $A$. Adding another pebble outside $A$ changes its complement even if $A$ stays the same.

| Question about the draw | Event | Labels that qualify |
|---|---|---|
| Did $A$ or $B$ happen, possibly both? | $A\cup B$ | 1, 2, 3, 4, 5, 6, 8, 9 |
| Did both happen? | $A\cap B$ | 5 |
| Did the draw miss $A$? | $A^c$ | 6, 7, 8, 9 |
| Did the draw miss both? | $(A\cup B)^c$ | 7 |
| Did exactly one happen? | $(A\cap B^c)\cup(A^c\cap B)$ | 1, 2, 3, 4, 6, 8, 9 |

Read the last row in two parts. The pebble can lie in $A$ and outside $B$, or in $B$ and outside $A$. That rules out both 5 and 7.

### Two ways to say what didn't happen

“I didn't draw a pebble in either set.” To check this, look outside the union. Your pebble must miss $A$ *and* miss $B$. Only 7 qualifies.

“I didn't draw a pebble in both sets.” This time 1 qualifies because it misses $B$. So does 6, which misses $A$. Even 7 qualifies. To pass, a pebble needs to miss $A$ *or* miss $B$. Only 5 fails.

These are **De Morgan's laws**.

$$
(A\cup B)^c=A^c\cap B^c,\qquad
(A\cap B)^c=A^c\cup B^c.
$$

Taking the complement changes “or” to “and” and vice versa. The same reasoning works for any number of events. For example, to miss “at least one head” you must get tails on every flip.

### Coin flips · Example 1.2.2

Flip a coin ten times and write down the results in order, using `H` for heads and `T` for tails. One possible record is `HHHTHHTTHT`. If you keep only the number of heads, you may lose track of whether the first flip was heads or whether two heads came in a row.

You can write the same record as $(1,1,1,0,1,1,0,0,1,0)$. In a sequence $(s_1,\ldots,s_{10})$, the entry $s_j$ is 1 for heads on flip $j$ and 0 for tails. The sample space $S$ contains all such sequences of ten zeros and ones. Let $A_j$ be the event that flip $j$ lands heads. For the first flip this means

$$
A_1=\lbrace(1,s_2,\ldots,s_{10}):s_j\in\lbrace 0,1\rbrace\text{ for }2\le j\le10\rbrace.
$$

Read the colon as “such that.” We fix the first entry at 1 and let each of the nine remaining entries be 0 or 1. That gives $2^9=512$ records in $A_1$ out of $2^{10}=1{,}024$ possible records.

**At least one head.** We accept a head in any position. The large union sign means to combine all ten events, keeping each record once.

$$
B=\bigcup_{j=1}^{10} A_j.
$$

Only the all-tails record falls outside $B$. That leaves $1{,}024-1=1{,}023$ records. If the flips are fair and independent, all the records have equal chances, so $P(B)=1{,}023/1{,}024$.

**All heads.** We need a head in every position. The intersection contains just one record, `HHHHHHHHHH`. With the same assumptions, $P(C)=1/1{,}024$.

$$
C=\bigcap_{j=1}^{10} A_j.
$$

**Two heads in a row.** Pick a starting position $j$. Both that flip and the next one must land heads. The pair can start at any of positions 1 through 9.

$$
D=\bigcup_{j=1}^{9}(A_j\cap A_{j+1}).
$$

The intersection checks a particular pair. The union allows all nine starting positions. Starting at position 10 would require an eleventh flip.

In the shorter record `HHH`, the pairs at positions 1–2 and 2–3 share the middle head. You found two pairs in one record. If the question asks whether a record contains *any* pair, count that record once. The same distinction comes up in the matching game.

The Python lab lists all 1,024 ten-flip records and finds 880 containing `HH`. If the flips are fair and independent, that gives $P(D)=880/1{,}024=55/64$.

### A deck of cards · Example 1.2.3

Draw one card from a standard 52-card deck without jokers. Each card has a rank, such as ace or king, and a suit, such as hearts or spades. The red suits are diamonds and hearts. Clubs and spades are black. For this experiment, let $A$ mean an ace, $B$ a black card, $D$ a diamond and $H$ a heart.

- $A\cap H$ contains the ace of hearts.
- $A\cap B$ contains two aces, the ace of clubs and the ace of spades.
- $A\cup D\cup H$ includes all 26 red cards and the two black aces. The red aces already belong to the red suits.
- $(A\cup B)^c$ contains the red cards that aren't aces.
- $(D\cup H)^c=B$ because removing both red suits leaves the black suits.

Can you express “the card is a spade” using those four events alone? Compare the king of clubs with the king of spades. Both are black. Neither is an ace, a diamond or a heart. Any combination of these four tests gives the same answer for the two kings. To tell them apart you need another test.

You can still define the event by listing the spades. In fact, you can build any event by deciding, for each card in turn, whether to include it. Those 52 yes-or-no choices give $2^{52}$ events, including the empty set and the entire deck.

If you turn over a joker, the outcome falls outside the sample space you chose. Check the deck before using that model again.

### Reading set notation

| Words | Mathematical test | What to check |
|---|---|---|
| $A$ implies $B$ | $A\subseteq B$ | Every outcome in $A$ belongs to $B$. |
| $A$ and $B$ are mutually exclusive, or disjoint | $A\cap B=\varnothing$ | They have no outcomes in common. |
| At least one event occurs | $\bigcup_i A_i$ | The outcome belongs to one or more of the events. |
| Every event occurs | $\bigcap_i A_i$ | The outcome belongs to all of them. |
| The events form a partition of $S$ | $\bigcup_i A_i=S$ and $A_i\cap A_j=\varnothing$ for $i\ne j$ | Each outcome belongs to exactly one group. |

The four suits partition the deck. “Ace” and “black” fail both checks. The black aces belong to both groups, and a red king belongs to neither. With a partition you can count the groups separately and add them without missing or repeating a card.

A **countably infinite** sample space has outcomes you can list, even if the list never ends. For example, record the flip on which you first see heads. The possibilities are $1,2,3,\ldots$ if a head eventually appears. You can add a separate outcome for a run that never produces a head.

A point chosen along a line segment gives a **continuous** example. No list can include all those points. The sample space is uncountable. Section 1.6 gives rules for assigning probabilities beyond a finite bag of pebbles.

## 1.3 Naive definition of probability

Give the nine pebbles equal mass. Since one pebble must come out, the nine equal chances add up to 1. Each pebble has probability $1/9$, and the five in $A$ together have probability $5\cdot(1/9)=5/9$.

For a **finite, nonempty sample space with equally likely outcomes**, write $\lvert S\rvert$ for the number of outcomes and $\lvert A\rvert$ for the number in $A$. Each outcome contributes $1/\lvert S\rvert$. Adding that contribution once for each outcome in $A$ gives the **naive definition**.

$$
P_{\text{naive}}(A)=\lvert A\rvert\cdot\frac{1}{\lvert S\rvert}
=\frac{\lvert A\rvert}{\lvert S\rvert}.
$$

| Event | Probability | Probability of its complement |
|---|---|---|
| $A$ | $5/9$ | $4/9$ |
| $B$ | $4/9$ | $5/9$ |
| Either or both | $8/9$ | $1/9$ |
| Both | $1/9$ | $8/9$ |

For the union, adding $5+4$ counts pebble 5 twice. You can subtract the extra copy or look outside both outlines. Only 7 lies outside, so the union contains $9-1=8$ pebbles.

Every outcome belongs to exactly one of $A$ and $A^c$. That leaves $\lvert S\rvert-\lvert A\rvert$ outcomes in the complement. Dividing by the total gives

$$
P(A^c)=\frac{\lvert S\rvert-\lvert A\rvert}{\lvert S\rvert}
=1-\frac{\lvert A\rvert}{\lvert S\rvert}=1-P(A).
$$

We assumed equal chances to derive this formula. In section 1.6 we'll see why the complement rule also holds for unequal chances.

### When do equal chances make sense?

**Symmetry.** In a well-shuffled deck each card has the same chance of coming first. For a coin, you might assume fair flips. Say how you toss the coin, since spinning it on a table could give a different result.

**Design.** In a simple random sample of $n$ people from a population of $N$, each group of $n$ distinct people has the same chance of selection. If you draw from a contact list, check who appears on it. Anyone missing from the list has no chance of selection.

**A starting point for comparison.** A **null model** predicts what you'd see under a stated assumption. You could treat all 365 dates as equally likely birthdays, assume independence and compare the predicted match rate with observations. A large gap merits investigation. Agreement on this one rate still leaves room for other models.

### Why two answers can have different chances

Is there life on Mars? You could answer “yes” or “no.” The same goes for intelligent life on Mars. Would you give both questions a 50% chance of a yes just because you don't know?

Imagine Mars has microbes and nothing more. That would count as life, but it wouldn't count as intelligent life. Intelligent life would qualify for both. So if you give even a small chance to a planet with only microbes, life must be more likely than intelligent life.

You can see the same issue at the card table. An ace either turns up or it doesn't. Four of the 52 equally likely cards are aces, so the chance of an ace is $4/52=1/13$. The other 48 cards all give the second answer.

### Check yourself

Draw one card from a well-shuffled standard deck. What's the chance of a red card that isn't an ace? Count the cards that qualify, then try counting the ones that don't.

<details>
<summary>Compare the two counts</summary>

Of the 26 red cards, two are aces. That leaves 24, for a probability of $24/52=6/13$.

The complement is “black or an ace.” Start with the 26 black cards. The black aces are already there, so add just the two red aces. The complement has probability $28/52$, leaving $1-28/52=6/13$ for a red card that isn't an ace.

</details>

You could check this answer by sorting a deck into two piles. In the next lesson we'll count the ways to deal five cards, where writing out the possibilities would take much longer.

[Chapter guide](README.md) · [Next · Multiplication rule →](02-multiplication.md)
