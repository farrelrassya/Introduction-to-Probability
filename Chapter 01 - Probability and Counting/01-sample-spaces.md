[Chapter guide](README.md) · **01 of 05** · [Next · Multiplication rule →](02-multiplication.md)

# From a question to a probability

Imagine two classmates walk in and announce that they share a birthday. How surprised should you be?

Before you put a number on that, ask how you found out. Did you pick these two students before asking for their birthdays? Or did you ask everyone in the room and wait for any two hands to go up? A pair of hands looks the same in both stories. The second question gives you many more ways to see it happen.

By the end of this lesson you'll be able to write down exactly what counts as a success. In the next lesson we'll calculate how much that distinction matters.

## 1.1 Why study probability?

You can know the rules of a game perfectly and still have no idea which card you'll turn over. You can also know which card you want and have quite a good idea of your chances. **Probability** is a way to reason about that uncertainty without claiming to know the outcome in advance.

Think of the difference between predicting one flip and describing a run of flips. If someone brings you a coin that has landed heads several times, it is tempting to say that tails is due. Another person might conclude that the coin favors heads. You need a model for how the coin behaves and some way to judge how unusual the run would be under that model. A streak alone doesn't settle either question.

### Where the uncertainty comes from

Sometimes you deliberately create randomness. Other times, you build a model for variation that is already there. Look for the uncertain part in each application from the chapter.

| Field | A question you could ask |
|---|---|
| Statistics | If we drew a new sample from the same population, how much might our estimate move just by chance? |
| Physics | What can we predict about the result of a quantum measurement, or about the collective behavior of many moving particles? |
| Biology | Given the parents' genetic information, which variants might a child inherit? How does the possibility of mutation affect the model? |
| Computer science | If an algorithm makes random choices, how often will it take a long time? Can a simpler randomized method work reliably? |
| Weather | A forecast gives rain a chance. Across many days with similar forecasts, how often does rain actually fall? |
| Games of chance | Do two ways of winning a dice game really give you the same chance? |
| Finance | If a future payment depends on an uncertain price, which possible price paths affect its value? |
| Political science | How much could a poll change with a different sample? How unusual is one district map among maps drawn under similar constraints? |
| Medicine | If treatment is assigned at random, could the difference between the groups still have arisen by chance? |
| Everyday decisions | How impressive is a coincidence once you count all the opportunities to notice one? |

Random assignment in the medical example illustrates a useful twist. Imagine the people who volunteer for treatment are also the people with more severe symptoms. A later difference between the groups could reflect their starting conditions. Random assignment breaks that deliberate link between starting conditions and treatment. The groups can still differ by chance. The assignment rule gives you a way to reason about how large those differences could be.

### Three habits for checking an answer

**Simulate the experiment.** Describe precisely how to make one random draw and how to score it. Repeat the procedure. The fraction of successes gives you an estimate under those rules. If the rules exclude an outcome the real experiment allows, running the code longer won't fix the problem.

**Look for a hidden assumption.** The book calls common traps *biohazards*. One appears when you write down a few possible answers and quietly give each the same chance. “A birthday match” and “no match” are two answers. They tell you nothing yet about their relative chances.

**Try a case that you understand completely.** In a room with one person, a shared birthday is impossible. In a room with more people than available dates, it is certain. A proposed formula that fails either check needs another look. A formula that passes both checks still needs a reason to work between them.

These habits work together. An extreme case can reveal a flaw in a simulation, and a simulation can draw your attention to a flaw in a counting argument. Start both by deciding what one possible outcome looks like.

## 1.2 Sample spaces and Pebble World

An **experiment** is the process that produces an outcome. Drawing a card is an experiment. Drawing the ace of hearts is one outcome. Drawing *an ace* describes a collection of possible outcomes. This distinction is the starting point for the notation.

- The **sample space** $S$ contains all possible outcomes of the experiment.
- An **outcome** $s$ is a single element of $S$. We write $s\in S$.
- An **event** $A$ is a subset of $S$. We write $A\subseteq S$.
- If the observed outcome is $s_{\text{actual}}$, the event occurs exactly when $s_{\text{actual}}\in A$.

The event exists as a set before you run the experiment. After the draw you can decide which events happened. One outcome can make many events happen at once. Drawing the ace of hearts gives you an ace, a red card and a heart.

### A bag you can draw on paper

For a finite sample space, imagine one pebble for each possible outcome. We pick one pebble. The chance of drawing a pebble depends on its share of the total mass in this imagined bag. Equal masses are a choice we can make in the model. The picture alone doesn't force that choice.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.1.png" width="996" alt="Nine pebbles in three rows. The solid boundary of A and dashed boundary of B share the center pebble."></p>

<p align="center"><em>Trace each outline separately, then find the pebble inside both.</em></p>

Look at the outer frame (figure 1.1). That's the entire bag. Number the circles row by row, starting in the upper left. The solid boundary runs around the top row and the first two pebbles of the middle row. The dashed boundary encloses the lower-right block. Using the labels from the Python notebook gives

$$
A=\lbrace 1,2,3,4,5\rbrace, \qquad B=\lbrace 5,6,8,9\rbrace.
$$

Follow the center pebble. It satisfies both descriptions. The lower-left pebble satisfies neither. Those two landmarks make it easier to read every operation below.

| Question about the draw | Set | Labels that qualify |
|---|---|---|
| Did A or B happen, possibly both? | $A\cup B$ | 1, 2, 3, 4, 5, 6, 8, 9 |
| Did both happen? | $A\cap B$ | 5 |
| Did A fail to happen? | $A^c$ | 6, 7, 8, 9 |
| Did neither happen? | $(A\cup B)^c$ | 7 |
| Did exactly one happen? | $(A\cap B^c)\cup(A^c\cap B)$ | 1, 2, 3, 4, 6, 8, 9 |

A **union** collects anything inside either boundary. An **intersection** keeps only the overlap. A **complement** takes everything in the sample space outside a chosen boundary. That last qualification matters. If the bag changes, the complement can change even if the chosen event stays the same.

### Translating “not” carefully

Consider “I didn't draw a pebble in either set.” You can check this by drawing the union and looking outside it. Or you can check that the pebble missed A and also missed B. Both procedures leave just the lower-left pebble.

Now try “I didn't draw a pebble in both sets.” A pebble inside A alone passes this test. A pebble inside B alone passes too. Only the center fails. Missing at least one set is enough.

These two translations are **De Morgan's laws**.

$$
(A\cup B)^c=A^c\cap B^c,\qquad
(A\cap B)^c=A^c\cup B^c.
$$

Moving the complement through the parentheses swaps “or” and “and.” This works with any number of events. The complement of “at least one head” is “every flip was tails.” Later we'll use the same move to count birthday lists without a single match.

### Coin flips · Example 1.2.2

Flip a coin ten times and keep the order. One possible outcome is `HHHTHHTTHT`. If you keep only the number of heads, you lose the ability to tell whether the first flip was heads. You might also lose the answer to a question about consecutive heads. Keep the whole string for now.

Write a head as one and a tail as zero. Then a possible record is a sequence $(s_1,\ldots,s_{10})$, where $s_j$ records the result of flip $j$. The symbol $A_j$ names the event that flip $j$ is a head. All other positions are free. For example,

$$
A_1=\lbrace(1,s_2,\ldots,s_{10}):s_j\in\lbrace 0,1\rbrace\text{ for }2\le j\le10\rbrace.
$$

The colon in the braces means “such that.” The first entry is fixed. The restrictions after the colon let each remaining entry be either possible result.

Try three different questions about the same experiment.

**Was there at least one head?** Any position can supply it. The large union sign collects all strings that pass at least one of the position tests.

$$
B=\bigcup_{j=1}^{10} A_j.
$$

The only string left out consists entirely of tails. This is the kind of event where listing the failures is far easier than listing the successes.

**Were all the flips heads?** Now every position must pass its test. The large intersection leaves just the all-heads string.

$$
C=\bigcap_{j=1}^{10} A_j.
$$

**Were there consecutive heads?** Pick a starting position. The flip there *and* its neighbor must be heads. Then allow *any* starting position that has a neighbor to its right.

$$
D=\bigcup_{j=1}^{9}(A_j\cap A_{j+1}).
$$

Read from the inside out. The intersection checks one adjacent pair. The union lets the pair start anywhere. Starting at the tenth flip would ask for an eleventh flip that never happened.

In the shorter example `HHH`, both neighboring pairs pass the test. The string belongs to the event once. If you wanted the **number** of adjacent pairs instead, you'd have to count the successful positions. This is the same distinction we'll need in the matching game.

### A deck of cards · Example 1.2.3

Draw one card from a standard deck with no jokers. Each outcome has both a rank and a suit. Let $A$ mean an ace, $B$ a black card, $D$ a diamond and $H$ a heart. The letters now belong to the card experiment.

- $A\cap H$ contains just the ace of hearts.
- $A\cap B$ contains the black aces, one from clubs and one from spades.
- $A\cup D\cup H$ contains every red card together with the two black aces. The red aces are already present.
- $(A\cup B)^c$ asks for a card that is neither an ace nor black. These are the red non-aces.
- $(D\cup H)^c=B$ because excluding both red suits leaves exactly the black suits.

Can you construct “the card is a spade” from those four tests alone? Compare the king of clubs with the king of spades. Both give the same answers to every test. Any combination of those answers will still treat the kings alike. You need a finer test to separate them.

The sample space itself contains all the detail you need. For each card, decide whether to include it in an event. Every sequence of those yes-or-no decisions picks a different subset. In a deck of 52 cards this gives $2^{52}$ possible events, including the empty set and the entire deck.

If you turn over a joker, stop and revisit the model. The assumption that the actual result belongs to the sample space has failed.

### A short dictionary for longer problems

| Words | Mathematical test | What to check |
|---|---|---|
| A implies B | $A\subseteq B$ | Every outcome that passes A passes B. |
| A and B are mutually exclusive, or disjoint | $A\cap B=\varnothing$ | No outcome passes both tests. |
| At least one event occurs | $\bigcup_i A_i$ | One successful test is enough. |
| Every event occurs | $\bigcap_i A_i$ | A single failed test rules the outcome out. |
| The events form a partition of S | $\bigcup_i A_i=S$ and $A_i\cap A_j=\varnothing$ for distinct indices | Every outcome belongs to exactly one group. |

The suits partition the deck. “Ace” and “black” fail both parts of the partition test. The black aces belong to both groups and a red king belongs to neither. A partition will let us count by separate cases without leaving anything out or counting anything twice.

A sample space can also be **countably infinite**, as when you record the positive whole number of the flip on which the first head occurs, assuming a head eventually arrives. You could list these outcomes in order forever. A **continuous** measurement such as a point chosen on a line segment gives an uncountable space. The finite bag picture works best when you can name each outcome separately. Section 1.6 will give us rules that extend beyond it.

## 1.3 Naive definition of probability

Return to the bag. Give all nine pebbles equal mass. Five carry labels in A, so five of the nine equally likely draws make A happen. This is the **naive definition**. It needs a finite, nonempty sample space whose outcomes all have the same chance.

$$
P_{\text{naive}}(A)=\frac{|A|}{|S|}.
$$

Here $|A|$ counts successful outcomes and $|S|$ counts all outcomes. The bars count distinct elements. They don't count how many descriptions each element satisfies.

| Event | Chance | Chance of its complement |
|---|---|---|
| A | $5/9$ | $4/9$ |
| B | $4/9$ | $5/9$ |
| Either | $8/9$ | $1/9$ |
| Both | $1/9$ | $8/9$ |

Take the row for “either.” Adding the first two event counts would use the center pebble twice. Instead look at the single pebble outside both outlines. Removing it from the full bag leaves eight. This is often a better way to count a complicated union.

In general, every outcome belongs to the event or to its complement, and none belongs to both. Subtracting the favorable count from the total gives

$$
P(A^c)=\frac{|S|-|A|}{|S|}=1-P(A).
$$

This derivation uses equal chances. The result will survive even when we drop that assumption.

### What makes equal chances reasonable?

**Symmetry.** In a well-shuffled deck no card has a preferred position. Each has the same chance of coming out first. For a coin we often begin with a fair model. The physical way it is tossed or spun can matter, so state that assumption before using it.

**Design.** In a simple random sample of $n$ people from a population of $N$, every subset of the required size should have the same chance. A program might sample perfectly from a contact list. If some people never appear on that list, they still have no chance of being selected. Check what population the method actually covers.

**A starting point for comparison.** A **null model** gives predictions under a stated assumption. You might begin by treating every date as equally likely, calculate a match probability, and compare that prediction with observations. Agreement on one number doesn't prove every part of the model. A large disagreement gives you a reason to investigate.

### Why two possible answers don't imply even odds

Is there life on Mars? You could list “yes” and “no.” You could do the same for intelligent life. If ignorance alone justified a half for each question, the two events would have the same chance. Yet intelligent life is one way for life to exist. There is also the possibility of life without intelligence. Giving that possibility any positive probability forces the broader event to have a larger probability.

You can see the same issue without leaving the card table. An ace either appears or it doesn't. Only four of the deck's equally likely cards are aces. The answer is $4/52=1/13$. The two descriptions collect very different numbers of outcomes.

### Check yourself

Draw a single card from the same shuffled deck. What is the chance of a red card that isn't an ace? Find it by counting directly, then try the complement.

<details>
<summary>Compare the two counts</summary>

There are 26 red cards. Removing the two red aces leaves 24. The probability is $24/52=6/13$.

The complement is “black or an ace.” Start with all the black cards and add just the red aces. That makes 28 cards. Subtracting their chance from one gives $1-28/52=6/13$ again.

Adding every ace to the black cards would count the black aces twice. Naming the overlap tells you exactly which cards to remove.

</details>

The deck was small enough to inspect. In the next lesson we'll use the same logic when the list of outcomes is too large to write down.

[Chapter guide](README.md) · [Next · Multiplication rule →](02-multiplication.md)
