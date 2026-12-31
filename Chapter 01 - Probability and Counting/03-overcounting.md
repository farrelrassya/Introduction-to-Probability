[Chapter guide](README.md) · [← Multiplication rule](02-multiplication.md) · **03 of 05** · [Next · Story proofs →](04-story-proofs.md)

# 1.4.2 Adjusting for overcounting

You find Ana and Bo near the top of a list of two-person committees. Farther down you see Bo and Ana. You can cross out one of those entries. Can you cut the whole count in half?

## How many times did you count each result?

Imagine looking under a fence and counting 48 sheep's legs. If you can see all four legs of each sheep, you've counted each animal four times. Divide by four to get $48/4=12$ sheep.

If one sheep hides a leg, $47/4$ tells you something went wrong. A whole number can be misleading too. In the last lesson we had 36 ordered pairs of ice cream cones. Halving 36 gives 18, but there were 21 different combinations. The six pairs of identical cones appeared only once each.

To **adjust for overcounting**, find the number of times each result appears. If there are $N$ distinct results and you counted each one exactly $c$ times, your list has $cN$ entries. Divide its length by $c$ to recover $N$. If some results appear more often than others, you can split the list into groups and correct each group separately.

### Committees and teams (Example 1.4.13)

Number four people from 1 to 4. Write `12` for the pair consisting of people 1 and 2.

**(a) How many committees of two can you choose?** List the smaller number first in each pair.

`12`, `13`, `14`, `23`, `24`, `34`

You get six committees. You could also choose one person in four ways and a second in three ways. That gives $4\cdot3=12$ ordered choices. Every committee appears twice, once in each order, so you get $12/2=6$ again.

**(b) How many ways can the four people split into two teams of two?** Assume the teams have no names. Try counting in three ways.

- List the games. You can have `12` against `34`, `13` against `24`, or `14` against `23`.
- Follow person 1. Any of the three others can be their teammate. The two people left over must play together.
- Choose one team using part (a). Choosing `12` leaves `34`, and choosing `34` leaves `12`. Both choices give the same game. Each split appears twice, so the count is $6/2=3$.

In part (a) it matters who serves on the committee and who stays out. In part (b) either side can come first on the list. If the teams were Red and Blue, swapping their colors would give a different assignment. You'd have six ways to pick Red, and everyone else would be Blue.

### Binomial coefficients (Definition 1.4.14)

For nonnegative integers $n$ and $k$, the **binomial coefficient** $\binom{n}{k}$ counts the subsets of size $k$ in a set of $n$ distinct objects. Read it as “n choose k.” Some calculators write it as $C(n,k)$. You choose without replacement and ignore order. Part (a) gives $\binom{4}{2}=6$.

For four people you can list the counts by committee size. There's one empty committee, four ways to choose one person and six ways to choose two. To choose three, decide which one of the four stays out. There's one way to choose everyone. The total is

$$
1+4+6+4+1=16=2^4,
$$

which agrees with the count of all subsets from the last lesson.

In the Python lab, `combinations` lists the groups. Use `comb` if you only need their number.

### Why we divide by a factorial (Theorem 1.4.15)

Choose three people from A, B, C, D and E. If you record the order, there are $5\cdot4\cdot3=60$ choices. Find all the entries for the committee with A, B and C.

`ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA`

The same three members appear in $3!=6$ orders. Every other committee of three has six orders too, so $\binom{5}{3}=60/6=10$.

For $1\le k\le n$, start with the ordered choices from Theorem 1.4.8. Divide by the $k!$ ways to arrange the members of each group.

$$
\binom{n}{k}=\frac{n(n-1)\cdots(n-k+1)}{k!}.
$$

The product on top stops just before $n-k$. Multiply the numerator and denominator by $(n-k)!$ to fill in the missing factors down to 1.

$$
\binom{n}{k}
=\frac{n(n-1)\cdots(n-k+1)(n-k)!}{k!(n-k)!}
=\frac{n!}{k!(n-k)!}.
$$

For $k=0$ the last formula gives $n!/(0!\cdot n!)=1$, the empty group. For $k=n$ it gives 1 again. If $k\gt n$, set $\binom{n}{k}=0$. You can't choose five different objects from a set of three.

### Which formula is easier to calculate? (Note 1.4.16)

For $\binom{100}{2}$, cancel $98!$ before you multiply.

$$
\binom{100}{2}=\frac{100!}{98!\cdot2!}
=\frac{100\cdot99}{2}=4{,}950.
$$

Computing $100!$ first would produce a 158-digit integer. Python can store that integer exactly, but a floating-point calculation can lose digits to rounding. Here you need just one multiplication and one division.

Also check $k\le n$ before using the factorial formula. If $k\gt n$, the expression $(n-k)!$ would require the factorial of a negative integer. Use the count of zero directly.

### Club officers (Example 1.4.17)

A club with $n\ge3$ members needs three different people to serve as president, vice president and treasurer. The president can be any of $n$ members. That leaves $n-1$ for vice president and $n-2$ for treasurer. The count is $n(n-1)(n-2)$.

Now remove the titles. Swapping the president and treasurer used to change the result. With no titles, you still have the same three officers. Each group appeared in $3!$ assignments, so there are

$$
\binom{n}{3}=\frac{n(n-1)(n-2)}{3!}
$$

groups. With ten members, you have $10\cdot9\cdot8=720$ assignments and $720/6=120$ groups.

If you're unsure whether order matters, try swapping two people and ask what changed. Before dividing, check that each group has the same number of possible orders.

### Rearranging the letters of a word (Example 1.4.18)

**LALALAAA** has three L's and five A's. Choose the three positions for the L's and fill the rest with A's. Each choice gives a different string.

$$
\binom{8}{3}=\frac{8\cdot7\cdot6}{3\cdot2\cdot1}=56.
$$

You could choose the five positions for the A's instead. Either set of positions determines the other, so $\binom{8}{5}=56$ too.

**STATISTICS** has three S's, three T's, two I's, one A and one C. You can count the rearrangements by filling positions or by giving each copy of a letter a label.

**Fill the positions.** Choose three of the ten slots for S, then three of the seven left for T. Choose two of the remaining four for I. The A can go in either of the last two slots and C takes the other one.

$$
\binom{10}{3}\binom{7}{3}\binom{4}{2}\cdot2\cdot1
=120\cdot35\cdot6\cdot2=50{,}400.
$$

**Label the copies.** Give each S a different color and do the same for the T's and I's. The ten letters are now distinct, so they have $10!$ orders. Erase the colors. For any given word, the S's could have traded places in $3!$ ways, the T's in $3!$ ways and the I's in $2!$ ways. Each word appears $6\cdot6\cdot2=72$ times in the labeled list. Dividing gives the same count.

$$
\frac{10!}{3!\cdot3!\cdot2!}=\frac{3{,}628{,}800}{72}=50{,}400.
$$

For a word of $n$ letters, let $r_1,\ldots,r_m$ count the copies of each distinct letter. The counts add up to $n$. The copies of the first letter can trade places in $r_1!$ ways, the copies of the second in $r_2!$ ways, and so on. Cancel those repetitions in the $n!$ labeled orders to get

$$
\frac{n!}{r_1!\cdot r_2!\cdots r_m!}
$$

distinct arrangements. A letter that occurs once contributes a factor of $1!=1$, which is why A and C didn't change the denominator for STATISTICS.

### The binomial theorem (Example 1.4.19)

A **binomial** has two terms, like $x+y$. You can see where the name “binomial coefficient” comes from by expanding

$$
(x+y)(x+y)(x+y).
$$

Pick $x$ or $y$ from each factor. There are $2\cdot2\cdot2=8$ products before you combine like terms. Three of them, $xxy$, $xyx$ and $yxx$, all equal $x^2y$. Their sum is $3x^2y$. The coefficient 3 is $\binom{3}{2}$ because you chose two of the three factors to supply $x$.

Choosing just one factor for $x$ gives $\binom{3}{1}=3$ copies of $xy^2$. You can take $x$ from every factor in just one way. The same holds for $y$. Together they give

$$
(x+y)^3=x^3+3x^2y+3xy^2+y^3.
$$

For $n$ factors, choose $k$ of them to supply $x$. The other $n-k$ supply $y$. Each choice gives the product $x^k y^{n-k}$, and there are $\binom{n}{k}$ choices. Add these contributions for $k=0,1,\ldots,n$ to get the **binomial theorem**.

$$
(x+y)^n=\sum_{k=0}^{n}\binom{n}{k}x^k y^{n-k}.
$$

The symbol $\sum$ means to add a term for each value of $k$. Set $x=y=1$. Every power on the right becomes 1, so

$$
2^n=\sum_{k=0}^{n}\binom{n}{k}.
$$

For $n=4$ this is the committee count $1+4+6+4+1=16$.

### A full house in poker (Example 1.4.20)

Take five cards from a well-shuffled 52-card deck without jokers. A **full house** consists of three cards of one rank and two of another, such as three sevens and two tens. What's the chance of getting one?

Each hand contains five distinct cards. Its cards can arrive in $5!=120$ orders, and every ordered deal has the same probability. Since every hand accounts for the same number of deals, all hands are equally likely. From the count in the last lesson,

$$
\binom{52}{5}=\frac{311{,}875{,}200}{120}=2{,}598{,}960.
$$

To count full houses, build one hand.

1. Choose a rank for the triple. There are 13 choices. Say you pick sevens.
2. Choose three of the four sevens in $\binom{4}{3}=4$ ways.
3. Pick a different rank for the pair. There are 12 choices left. Say you pick tens.
4. Choose two of the four tens in $\binom{4}{2}=6$ ways.

You can read the triple and the pair straight off a finished hand, so this counts each full house once. Multiply to get $13\cdot4\cdot12\cdot6=3{,}744$ hands, then divide by the total.

$$
P(\text{full house})
=\frac{13\binom{4}{3}\cdot12\binom{4}{2}}{\binom{52}{5}}
=\frac{3{,}744}{2{,}598{,}960}
\approx0.00144.
$$

That's about one hand in 694. The denominator tells you we're choosing five cards from 52. In the numerator, the factor $13\cdot12$ gives the two ranks different roles. Choosing the ranks in $\binom{13}{2}=78$ ways leaves you with one more decision. Will you have three sevens or three tens? Skipping that choice halves the count.

### The Newton–Pepys problem (Example 1.4.21)

Samuel Pepys asked Isaac Newton which of three dice bets offered the best chance of winning. Assume all the dice are fair, six-sided and independent.

- To win $A$, roll at least one 6 with six dice.
- To win $B$, roll at least two 6s with twelve dice.
- To win $C$, roll at least three 6s with eighteen dice.

You expect one 6 per six dice on average. Each bet sets its target at that average for the number of dice you roll. Does that give the bets equal chances?

Label the dice. The bets have $6^6$, $6^{12}$ and $6^{18}$ equally likely outcomes, respectively. Count the losing rolls first. To get exactly $j$ sixes on $m$ dice, choose which $j$ dice show 6. Each of the other $m-j$ dice can show any of five faces. This gives $\binom{m}{j}5^{m-j}$ rolls.

**Bet A loses only with no 6s.** All six dice have five faces left to choose from.

$$
P(A)=1-\frac{5^6}{6^6}\approx0.6651.
$$

**Bet B loses with zero or one 6.** There are $5^{12}$ rolls with none. For one 6, choose its die in $\binom{12}{1}=12$ ways and give the other eleven dice five choices each.

$$
P(B)=1-\frac{5^{12}+\binom{12}{1}5^{11}}{6^{12}}\approx0.6187.
$$

**Bet C loses with zero, one or two 6s.** The first two counts are $5^{18}$ and $18\cdot5^{17}$. For two 6s, choose the dice in $\binom{18}{2}=153$ ways and let the remaining sixteen dice show any of the other five faces. A roll belongs to only one of these cases, so add the counts.

$$
P(C)=1-\frac{5^{18}+\binom{18}{1}5^{17}+\binom{18}{2}5^{16}}{6^{18}}\approx0.5973.
$$

Bet A wins most often. Newton calculated the answer correctly. As Stephen Stigler pointed out, the intuitive explanation Newton offered didn't use the fairness of the dice. That matters because loading the dice can change the ranking.

#### Loading the dice

Suppose each die independently shows a 6 with probability $1/2$. Record just “6” or “other” for each die. All $2^m$ records for $m$ dice now have equal chances.

| Bet | Losing records | Chance of winning |
|---|---|---|
| $A$ | One record with no 6s | $1-1/2^6\approx0.9844$ (98.44%) |
| $B$ | $1+12=13$ | $1-13/2^{12}\approx0.9968$ (99.68%) |
| $C$ | $1+18+153=172$ | $1-172/2^{18}\approx0.9993$ (99.93%) |

Now C is the best bet. You can try other probabilities in the [interactive dice example](https://farrelrassya.github.io/Introduction-to-Probability/overcounting.html#pepys).

For a general calculation, let $X$ count the 6s on $m$ independent dice, each with probability $p$ of showing 6. To get exactly $j$ sixes, choose their positions in $\binom{m}{j}$ ways. For a particular choice, multiply $j$ factors of $p$ for the sixes and $m-j$ factors of $1-p$ for the other faces. The chance of that record is $p^j(1-p)^{m-j}$.

Choose a target $r$ between 1 and $m$. If you need at least $r$ sixes to win, the losing counts run from 0 through $r-1$. Add those probabilities and subtract from 1.

$$
P(X\ge r)=1-\sum_{j=0}^{r-1}\binom{m}{j}p^j(1-p)^{m-j}.
$$

For bet B with fair dice, take $m=12$, $r=2$ and $p=1/6$. The two losing terms are $(5/6)^{12}$ and $12(1/6)(5/6)^{11}$, the same two terms we counted above.

### The Bose–Einstein count for unordered draws with replacement (Example 1.4.22)

Suppose you choose $k$ times from $n$ objects with replacement. You care only how often each object appears. For two scoops of ice cream from three flavors, chocolate (C), vanilla (V) and strawberry (S), there are $3^2=9$ ordered results. Ignoring order gives six choices.

`CC`, `VV`, `SS`, `CV`, `CS`, `VS`

The choice `CV` comes from two orders, while `CC` comes from one. You can't divide by a common repetition factor. Instead, give each flavor a box. For each scoop, put a dot in the corresponding box. The dots look alike, so only the number in each box matters.

You can recover the scoops from the box counts and the box counts from the scoops. We call these descriptions **isomorphic** because they correspond one to one.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.6.png" width="1046" alt="Four boxes with one, two, three and one particles, and below them the same content drawn with bars and dots"></p>

<p align="center"><em>Read the dots between successive walls to recover the contents of each box.</em></p>

In figure 1.6 the four boxes hold seven particles. Reading the dots from left to right gives one, two, three and one. Four boxes need three interior walls because neighboring boxes share a wall. The two outer walls stay fixed.

For ice cream, write the boxes in the order C, V, S and put in two dots. These are all the possibilities.

```text
CC  | ● ● | | |
CV  | ● | ● | |
CS  | ● | | ● |
VV  | | ● ● | |
VS  | | ● | ● |
SS  | | | ● ● |
```

Adjacent walls enclose an empty box. Each order of dots and interior walls describes one choice of scoops, and each choice has one such code.

With $n\ge1$ boxes and $k\ge0$ particles, set aside the fixed outer walls. Arrange $k$ dots and $n-1$ interior walls in $k+n-1$ positions. Choose the $k$ positions for the dots. The remaining positions must hold walls. You could also choose the $n-1$ wall positions first and fill the rest with dots. Either choice gives the same count.

$$
\binom{n+k-1}{k}=\binom{n+k-1}{n-1}.
$$

For the three flavors, two dots and two interior walls give $\binom{4}{2}=6$ choices. In the figure, seven dots and three interior walls give $\binom{10}{7}=120$ arrangements. For the two cones from the last lesson, six kinds and two purchases give $\binom{7}{2}=21$.

You may know this method as **stars and bars**, using stars in place of dots. It also counts the solutions in nonnegative integers to

$$
x_1+x_2+\cdots+x_n=k.
$$

Take $x_i$ to be the number of particles in box $i$. Each solution corresponds to one arrangement, so there are $\binom{n+k-1}{k}$ solutions. With $n=3$ and $k=2$, the choice `CV` gives $(1,1,0)$ and $1+1+0=2$.

The name Bose–Einstein honors Satyendra Nath Bose and Albert Einstein. In the 1920s they studied indistinguishable particles. Their work led to the prediction of a state of matter now known as a Bose–Einstein condensate.

### Are the unordered results equally likely? (Note 1.4.23)

Suppose a machine chooses each scoop independently and gives the three flavors equal chances. Of the nine equally likely ordered results, three have the same flavor twice. The probability is $3/9=1/3$.

Using the six unordered choices in the denominator would give $3/6=1/2$. That gives `CC` the same weight as `CV`, even though `CV` can occur in two orders. The machine gives `CC` probability $1/9$ and `CV` probability $2/9$.

A survey that makes $k$ independent, uniform draws with replacement from a population of $n$ works the same way. The $n^k$ ordered samples are equally likely. Once you group them by how often each person appeared, some groups may contain more samples than others.

For three independent birthdays on a uniform 365-day calendar, ignoring order gives

$$
\binom{365+3-1}{3}=\binom{367}{3}=8{,}171{,}255
$$

different lists. Dividing $365^3$ by $3!$ would miss the repeats. Compare (May 1, March 31, April 11) with (March 31, March 31, April 11). The first has six orders. The second has only three because the two March birthdays can trade places without changing the record. The first list is twice as likely as the second.

For probabilities, use the $365^3$ ordered lists or weight each unordered list by its number of orders. With poker hands every group contains exactly 120 ordered deals. With repeated draws, check how the experiment assigns chances before treating the unordered results as equally likely.

## Four ways to choose

Can an object appear twice? Does its position matter? Use the answers to find the count. The numerical examples use $n=3$ and $k=2$.

| Sampling rule | Order matters | Order ignored |
|---|---|---|
| **With replacement** | $n^k$, here 9 | $\binom{n+k-1}{k}$, here 6 |
| **Without replacement** | $n(n-1)\cdots(n-k+1)$, here 6 | $\binom{n}{k}$, here 3 |

In the bottom row, each group has $k!$ orders. Dividing by $k!$ takes you from left to right. In the top row, repeats can change the number of orders from one group to the next.

## Check yourself

**1.** Eight people want to choose a team of three. How many teams can they form? How many ways can they assign three different people to be captain, goalkeeper and coach?

<details>
<summary>Compare teams with job assignments</summary>

The jobs give $8\cdot7\cdot6=336$ assignments. Each team of three can take the jobs in $3!=6$ ways, so there are $\binom{8}{3}=336/6=56$ teams.

</details>

**2.** How many distinct arrangements can you make from the letters of MISSISSIPPI?

<details>
<summary>Count the copies of each letter</summary>

There are four I's, four S's, two P's and one M. Giving all eleven letters labels produces $11!$ arrangements. Remove the labels and each arrangement appears $4!\cdot4!\cdot2!$ times. That leaves

$$
\frac{11!}{4!\cdot4!\cdot2!}=34{,}650.
$$

</details>

**3.** How many ways can six people split into three pairs if the pairs have no names?

<details>
<summary>Check whether the pairs have an order</summary>

Choosing the pairs in sequence gives $\binom{6}{2}\binom{4}{2}\binom{2}{2}=15\cdot6\cdot1=90$ lists. The binomial coefficients already ignore order within each pair. The three pairs themselves can appear in $3!=6$ orders, so the answer is $90/6=15$.

</details>

**4.** A shop sells three kinds of donuts. How many different boxes of four can you buy if only the contents matter? If the shop picks each donut independently and gives each kind equal chances, are all boxes equally likely?

<details>
<summary>Compare four of a kind with a mixed box</summary>

Four dots and two dividers give $\binom{3+4-1}{4}=\binom{6}{4}=15$ boxes. The shop can make $3^4=81$ equally likely ordered picks. Only one sequence gives four plain donuts, so that box has probability $1/81$. For three plain and one chocolate, the chocolate donut can come in any of four positions. That box has probability $4/81$.

</details>

## Summary

Divide by $c$ when each result appears $c$ times. A committee of $k$ distinct people has $k!$ orders, which gives the binomial coefficient. The same count tells you which positions hold a repeated letter, which factors supply $x$, which cards make a hand and which dice show 6.

With repeats allowed and order ignored, stars and bars counts possible selections. To find their probabilities, check how many ordered draws produce each one.

In the next lesson we'll use two ways of counting the same objects to prove identities.

[Chapter guide](README.md) · [← Multiplication rule](02-multiplication.md) · [Next · Story proofs →](04-story-proofs.md)
