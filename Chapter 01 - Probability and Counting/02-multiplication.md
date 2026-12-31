[Chapter guide](README.md) · [← Sample spaces](01-sample-spaces.md) · **02 of 05** · [Next · Overcounting →](03-overcounting.md)

# 1.4 How to count

Deal five cards from a standard deck and write them down in order. If you wrote down one deal per second, listing them all would take almost ten years. To count them, you only need to know how many cards remain before each draw.

## Counting five-card deals

For a finite sample space $S$ with equally likely outcomes, the naive definition gives

$$
P(A)=\frac{\lvert A\rvert}{\lvert S\rvert}.
$$

In the pebble diagram you counted the pebbles inside the outline of $A$ and divided by the total in the bag. For a six-sided die you can list all six outcomes on one line. For cards, it helps to think about what's left in the deck.

Any of 52 cards can come first. You keep that card, so only 51 can come second. By the fifth draw, four cards are on the table and 48 remain in the deck. The number of ordered deals is

$$
52\cdot51\cdot50\cdot49\cdot48=311{,}875{,}200.
$$

A 365-day year has $365\cdot24\cdot60\cdot60=31{,}536{,}000$ seconds. At one deal per second, that's about 9.9 years of writing.

The study of counting and arrangements is part of **combinatorics**. To see why multiplying works, start with a smaller example you can draw.

## 1.4.1 Multiplication rule

### Counting outfits on a tree

You own three shirts and four pairs of trousers. Each shirt goes with all four pairs. Lay out the first shirt and you can make four outfits. The second gives you four more, and the third another four. That's $4+4+4=3\cdot4=12$ outfits.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.2.png" width="1062" alt="Tree with three main branches that each split into four smaller branches"></p>

<p align="center"><em>Follow one long branch and then one short branch to put together an outfit.</em></p>

In the **tree diagram** in figure 1.2, the first step (experiment $A$) is choosing a shirt. Each of the three long branches leads to four short branches for the trousers (experiment $B$). Each circle on the right represents one outfit. There's exactly one path to each circle.

A **compound experiment** has two or more steps. Suppose the first step has $a$ possible results and each of those results leaves $b$ choices at the second step. You can count all the paths by adding $b$ once for each first choice. This is the **multiplication rule** (Theorem 1.4.1).

$$
\underbrace{b+b+\cdots+b}_{a\text{ times}}=ab.
$$

If each path continues in $c$ ways at a third step, the count grows to $abc$. You can keep going for as many steps as you need.

Before using the product, check that the number of choices at each step is the same for every path that reaches it. Then ask whether two paths can lead to what you'd count as the same result. We'll see both issues at the ice cream shop.

### Which choice comes first? (Note 1.4.2)

You could start with the trousers. Each pair goes with three shirts, so you get $4\cdot3=12$ outfits again. Even if two dice land at the same time, you can read one and then the other. “First” and “second” refer to the order you choose for counting.

### Runners (Example 1.4.3)

Ten runners finish a race without a tie. How many ways can they take first, second and third place?

Any of the ten runners can win. That leaves nine for second place and eight for third.

$$
10\cdot9\cdot8=720.
$$

If Ana wins, Bo can come second. If Bo wins, he can't come second. The *names* available for second place depend on who won. The *number* available is nine either way. That's enough to multiply.

You could fill the podium starting with bronze. There are ten choices for bronze, nine for silver and eight for gold. You still get 720 results.

### Chessboard and crossword (Example 1.4.4)

To locate a unit square on a chessboard, give its row and column. Each of eight rows has eight columns, so there are $8\cdot8=64$ unit squares.

How many are white? A quarter turn of the board pairs each white square with a black one, so half the squares are white. You can check by counting four white squares per row. Either way, $64/2=8\cdot4=32$.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.3.png" width="1052" alt="A chessboard on the left and a crossword grid on the right"></p>

<p align="center"><em>Compare the first, third and fifth rows of the two grids.</em></p>

The crossword on the right in figure 1.3 has $15\cdot15=225$ squares in all. Its first row has 13 white squares, the third has 15 and the fifth has 11. Multiplying 15 by the first row's count would treat all rows as if they had 13 white squares.

Go row by row and group equal counts. Four rows have 11 white squares each, seven have 13, two have 14 and two have 15. These groups cover all $4+7+2+2=15$ rows, so add their contributions.

$$
4\cdot11+7\cdot13+2\cdot14+2\cdot15
=44+91+28+30=193.
$$

### Ice cream cones (Example 1.4.5)

An ice cream shop sells cake cones and waffle cones. Each comes with one scoop of chocolate (C), vanilla (V) or strawberry (S). How many orders can you make?

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.4.png" width="1074" alt="Two trees for the same ice cream order, one starting with the cone and one with the flavor"></p>

<p align="center"><em>Find vanilla in a waffle cone on each tree.</em></p>

On the left in figure 1.4, follow the waffle branch, then V. On the right, follow V, then waffle. You get the same ice cream. The shop can ask about the cone first or the flavor first, giving $2\cdot3=3\cdot2=6$ orders.

Suppose the shop offers only mango, lemon and mint in waffle cones and keeps the original flavors for cake cones. You still have three flavors per cone, so the count stays at six.

Now go back to the original menu and cross out chocolate in a waffle cone. The cake branch has three ends and the waffle branch has two. Add them to get $3+2=5$. Count by flavor instead and you get $1+2+2=5$ because chocolate now comes in just one kind of cone.

#### Two cones in one day

With the full six-item menu, you buy one cone in the afternoon and one in the evening. There are $6\cdot6=36$ ordered pairs. For instance, `(cakeC, waffleV)` means chocolate in a cake cone first and vanilla in a waffle cone later.

Suppose you only want a list of what you ate. Can you divide 36 by two and call it 18 different pairs? Try swapping the two cones.

- If the cones differ, you have $6\cdot5=30$ ordered pairs. Each combination appears twice, once in each order. That leaves $30/2=15$ combinations.
- If the cones are identical, swapping them leaves the same record. Each of the six pairs like `(cakeC, cakeC)` appears once. Keep all six.

There are $15+6=21$ possible lists. Dividing the whole count by two would cut those six identical pairs in half too.

If all 36 ordered pairs are equally likely, the chance of one `cakeC` and one `waffleV` is $2/36$. The chance of two `cakeC` cones is $1/36$. The 21 unordered lists aren't equally likely, so dividing by 21 would give the wrong probabilities.

### Subsets (Example 1.4.6)

Start with the set $\lbrace1,2,3\rbrace$. For each number ask, “In or out?” Three choices with two answers each give $2\cdot2\cdot2=8$ subsets.

∅, {1}, {2}, {3}, {1, 2}, {1, 3}, {2, 3}, {1, 2, 3}

Three “out” answers give the empty set $\varnothing$. Three “in” answers give the whole set. Every answer sequence picks a subset, and you can recover the sequence by checking which numbers the subset contains. That accounts for each subset once.

For $n$ elements you make $n$ such choices, giving $2^n$ subsets. This explains the count in Example 1.2.3. A one-card draw has 52 possible outcomes. You can include or exclude each card when defining an event, so there are $2^{52}$ events, about 4.5 quadrillion.

### Sampling with replacement (Theorem 1.4.7)

A jar holds $n$ balls numbered 1 through $n$. Draw a ball, record its number and put it back before drawing again. This is **sampling with replacement**. You can draw the same ball more than once.

Try two draws from a jar of three balls. Each digit below records one draw.

`11`, `12`, `13`, `21`, `22`, `23`, `31`, `32`, `33`

Both `12` and `21` appear because the order matters. The first draw has three choices and the second has three again. For $k$ draws from $n$ balls, multiply one factor of $n$ for each draw.

$$
\underbrace{n\cdot n\cdots n}_{k\text{ draws}}=n^k.
$$

For a four-digit code with repeats and leading zeros allowed, the ten digits give the base $n=10$. The four slots give the exponent $k=4$. You get $10^4=10{,}000$ codes, from `0000` to `9999`. Since you put each ball back, even $k\gt n$ is fine.

### Sampling without replacement (Theorem 1.4.8)

Keep each ball out of the jar after drawing it. In **sampling without replacement**, a label can appear at most once. Cross `11`, `22` and `33` off the list above. The six remaining records agree with the count $3\cdot2=6$.

With $n$ balls you start with $n$ choices, then $n-1$. By draw $k$ you've removed $k-1$ balls, so you have $n-(k-1)=n-k+1$ choices left. For $1\le k\le n$ the number of ordered records is

$$
n(n-1)\cdots(n-k+1).
$$

There are $k$ factors. For one draw the count is $n$. For three places in the ten-person race the last factor is $10-3+1=8$. For the five cards at the start of the lesson it's $52-5+1=48$.

If $k\gt n$, there are no possible records. Try taking four different balls from a jar of three. The fourth draw has zero choices, so the count is $3\cdot2\cdot1\cdot0=0$.

### Permutations and factorials (Example 1.4.9)

Draw all the balls without replacement and record their order. You have a **permutation**, an arrangement of all the objects. For instance, `35124` uses each number from 1 to 5 once.

Set $k=n$ in the last count. The final factor is $n-n+1=1$. We write the product as $n!$ and read it as “n factorial.”

$$
n!=n(n-1)(n-2)\cdots1.
$$

Three friends can line up for ice cream in $3!=3\cdot2\cdot1=6$ ways. Ten friends can line up in $10!=3{,}628{,}800$ ways. We set $0!=1$ because there's exactly one empty arrangement. The same reasoning gives one empty record if you make zero draws.

For a shorter ordered selection, stop after $k$ factors. Equivalently, cancel the factors from $n-k$ down to 1. For $0\le k\le n$ the count is

$$
\frac{n!}{(n-k)!}.
$$

The Python lab uses `perm(n, k)` for this count. For example, `perm(10, 3)` gives $10!/7!=10\cdot9\cdot8=720$.

### The birthday problem (Example 1.4.10)

In a class of $k$ people, what's the probability that at least two share a birthday? Count a match whenever the month and day agree, regardless of birth year.

Leave out February 29 and give each person the same chance of being born on each of the 365 dates. Assume birthdays are **independent**. Knowing some people's birthdays leaves the chances for the others unchanged. Twins in the class could make that assumption a poor fit.

#### Count all the birthday lists

Write the names in a fixed order and put a date beside each. Different people can have the same birthday, so each of the $k$ entries has 365 choices. This gives $365^k$ lists, as in sampling with replacement. Under our assumptions they all have the same probability.

#### Count the lists with no match

Emma might share a birthday with Steve, Steve might share one with Naomi, or all three might share a date while two other classmates share another. Those cases overlap. In the complement, every birthday must be different.

Emma can have any of 365 dates. Steve has 364 ways to avoid Emma's date. If those dates differ, Naomi has 363 ways to avoid both. By person $k$, there are $k-1$ dates to avoid.

For $1\le k\le365$, the count of lists that pass this test is $365\cdot364\cdots(365-k+1)$. We used the count for sampling *without* replacement to pick out the lists with no repeats. The birthday model still allows repeats.

#### Divide and take the complement

Divide the number of lists with distinct dates by the number of all possible lists.

$$
P(\text{no match})=\frac{365\cdot364\cdots(365-k+1)}{365^k}.
$$

Every other list contains at least one match. Subtract the fraction above from 1.

$$
P(\text{at least one match})
=1-\frac{365\cdot364\cdots(365-k+1)}{365^k}.
$$

You may see the same formula written with a product sign.

$$
P(\text{at least one match})=1-\prod_{i=0}^{k-1}\frac{365-i}{365}.
$$

Read $\prod$ as “multiply.” Here $i$ counts the people already in the room. If their birthdays all differ, the next person has $365-i$ dates that avoid a match. Start at $i=0$ and stop at $i=k-1$.

For three people the first factor $365/365$ cancels. The chance of three different dates is $(364/365)(363/365)\approx0.9918$, leaving

$$
P(\text{match among three})=1-\frac{364}{365}\cdot\frac{363}{365}
\approx0.0082.
$$

That's about 0.82%. How many classmates do you need before the probability reaches 50%?

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.5.png" width="1052" alt="Dots rising in an S shape from 0 to 1 as the group size grows from 1 to 100"></p>

<p align="center"><em>Find the first dot above the dashed line at 0.5.</em></p>

In figure 1.5 each dot shows the probability of a match for a class size $k$ from 1 to 100. Look just to the right of 20. With 22 people the probability is about 47.57%. With 23 it reaches 50.73%. The extra person has to avoid 22 dates when the first 22 all differ, so the chance of *no* match picks up a factor of $343/365$.

By 57 people the probability of a match exceeds 99%. The dots look as if they reach 1, but even 365 people could all have different birthdays. The 366th person makes a match certain because there are only 365 dates.

#### Whose birthday has to match?

Two people chosen in advance have a $1/365$ chance of matching. Once you know the first date, only one of 365 dates works for the second person.

In a class of 23, you have 22 classmates to compare with yourself. If *any* pair can match, each of the 23 people has 22 possible partners. This counts Emma with Steve and Steve with Emma separately. Divide by two to get $23\cdot22/2=253$ distinct pairs.

Adding $1/365$ for all 253 pairs would count a class with three people born on the same date at least three times. The complement calculation counts that class once.

#### What if some dates are more common?

Imagine a calendar with just two dates. Give each person an independent draw. With equal chances, two people match on the first date with probability $(1/2)^2$ and on the second with probability $(1/2)^2$. They can't match on both, so the total is $1/4+1/4=1/2$.

Now give the first date probability $3/4$ and the second $1/4$. The chance of a match rises to

$$
\left(\frac{3}{4}\right)^2+\left(\frac{1}{4}\right)^2
=\frac{9+1}{16}=\frac{5}{8}.
$$

For a class of 23, unequal chances on a 365-day calendar also make a match more likely if everyone draws independently from the same calendar. The Python lab lets you try this, and the book explores it in Problem 62.

Problems 26 and 27 apply the birthday idea to statistics and computer science. For example, a survey that samples with replacement may select the same person twice.

### Keeping track of labels (Note 1.4.11)

The birthdays formed a list because each person had a place on it. In statistics, the **population** is the whole group you want to learn about. Give each member a name or number before you draw a sample. Even with a jar of identical white balls, you can picture a tiny number on each one. Then you can tell the difference between drawing the same ball twice and drawing two balls that look alike.

### Leibniz's mistake (Example 1.4.12)

Roll two independent fair six-sided dice. Which total has the better chance, 11 or 12?

Call one die green and the other orange. Each of the six green faces can occur with any of the six orange faces. Fairness and independence make all $6\cdot6=36$ ordered pairs equally likely.

| Sum | Results (green, orange) | Probability |
|---|---|---|
| 11 | (5, 6) and (6, 5) | $2/36=1/18\approx0.056$ |
| 12 | (6, 6) | $1/36\approx0.028$ |

A total of 11 is twice as likely as 12. The mathematician and philosopher Gottfried Wilhelm Leibniz treated a 5 with a 6 as one possibility and two 6s as another. He gave them equal chances. Grouping the two rolls that make 11 hid one of the ways to win.

Even if the dice look identical, imagine coloring one. The color helps you follow the die without changing how it lands. Before dividing counts, check that the outcomes you kept have equal chances. Note 1.4.23 applies this check to larger samples.

## Common counting mistakes

- Count the choices on each branch. If the counts differ, add them as you did for the crossword rows.
- In $n^k$, use the number of options per draw as the base and the number of draws as the exponent.
- Divide a count by two only when each result appears twice. Try swapping two identical cones before halving the whole list.
- Label dice, balls and coins before you decide which outcomes to group together.

## Check yourself

**1.** A café offers four breads, three fillings and two sauces. How many sandwiches can you make with one of each? Suppose one bread comes with only one of the sauces. How many sandwiches remain?

<details>
<summary>Count the choices for each bread</summary>

The full menu gives $4\cdot3\cdot2=24$ sandwiches. After the change, three breads still give $3\cdot2=6$ sandwiches each. The remaining bread gives $3\cdot1=3$. Add them to get $3\cdot6+3=21$.

</details>

**2.** A code uses three letters from a 26-letter alphabet. How many codes can you make if letters may repeat? How many if each letter can appear only once?

<details>
<summary>Compare the choices for the last two slots</summary>

With repeats, each slot accepts all 26 letters, giving $26^3=17{,}576$ codes. Without repeats, the first letter leaves 25 choices for the next and 24 for the last. The count is $26\cdot25\cdot24=15{,}600$.

</details>

**3.** Roll two independent fair six-sided dice. Which sum is more likely, 2 or 3?

<details>
<summary>List the rolls for each total</summary>

You can make 3 with (1, 2) or (2, 1). Only (1, 1) gives 2. The chances are $2/36$ and $1/36$, so 3 is twice as likely.

</details>

**4.** Four people are in a room. Under the birthday assumptions above, what's the chance that at least two share a birthday?

<details>
<summary>Start with four different dates</summary>

There are $365^4$ possible birthday lists. To avoid a match, each new person has to avoid one more date than the person before. The fourth person has 362 dates left. Divide the count of lists with no match by the total and subtract from 1.

$$
1-\frac{365\cdot364\cdot363\cdot362}{365^4}
\approx0.01636.
$$

That's about 1.64%.

</details>

## Summary

The multiplication rule counts paths through a series of choices. Each step can have a different number of options, as long as the count at that step is the same for every path leading there. Ordered draws give $n^k$ records with replacement and $n(n-1)\cdots(n-k+1)$ without replacement for $1\le k\le n$.

In the birthday problem we used both counts, keeping each person's label. With a hand of cards or a committee you may want to forget the order. The next lesson shows when you can do that by dividing.

[Chapter guide](README.md) · [← Sample spaces](01-sample-spaces.md) · [Next · Overcounting →](03-overcounting.md)
