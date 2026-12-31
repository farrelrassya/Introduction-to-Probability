[Chapter guide](README.md) · [← Bayes' rule](02-bayes.md) · **03 of 06** · [Next · Independence →](04-independence.md)

# Predicting the fourth flip

You picked one of two coins and got three heads in a row. You're about to flip the same coin again. How likely is another head?

One coin is fair and the other lands heads three quarters of the time. The first three flips made it more likely that you picked the biased coin. How much should that change your prediction?

## 2.4 Conditional probabilities are probabilities

### Keeping the evidence fixed

Recall the [diary of 100 mornings](01-conditioning.md). Of the 30 mornings with dark clouds, 18 led to rain. What's the chance it stayed dry on a morning with dark clouds?

You can count the 12 dry days directly, or subtract the chance of rain from 1. The two methods agree because both use the same 30 mornings.

$$
P(R^c\mid C)=\frac{12}{30}=1-\frac{18}{30}=1-P(R\mid C).
$$

Move that little $c$ to the other side of the bar and you get $P(R\mid C^c)$. Now you're asking how often it rained on mornings *without* dark clouds. That takes you to a different row, with two rainy days out of 70.

The complement rule still works after an update. So do the other probability rules you learned in Chapter 1, provided you keep the evidence fixed throughout the calculation.

### One event, two probability functions · Note 2.4.1

Let $E$ be something you've learned, with $P(E)\gt 0$. For every event $A$ define

$$
\tilde P(A)=P(A\mid E)=\frac{P(A\cap E)}{P(E)}.
$$

The little mark over $P$ reminds us we're using the information in $E$. Both $P$ and $\tilde P$ take an event as input and return a number. Give each of them the event “rain” and the first might return 0.20 while the second returns 0.60.

You'll also see the second function written $P(\cdot\mid E)$. The dot marks the place where the event goes. The expression $A\mid E$ on its own doesn't name a new event.

### Why the usual rules still hold

We can check the [Chapter 1 axioms](https://github.com/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2001%20-%20Probability%20and%20Counting/05-probability.md) for $\tilde P$ directly. First, $A\cap E$ lies inside $E$, so $0\le P(A\cap E)\le P(E)$. Dividing by $P(E)$ puts $\tilde P(A)$ between 0 and 1.

For the empty event and the whole sample space $S$, use $\varnothing\cap E=\varnothing$ and $S\cap E=E$.

$$
\tilde P(\varnothing)=\frac{P(\varnothing)}{P(E)}=0,\qquad
\tilde P(S)=\frac{P(E)}{P(E)}=1.
$$

Next suppose $A_1,A_2,\ldots$ are disjoint. Keeping only the part of each event inside $E$ can't create any overlaps. And if an outcome belongs to $E$ and to one of the $A_j$, it belongs to one of those smaller parts. In symbols,

$$
\left(\bigcup_{j=1}^{\infty} A_j\right)\cap E
=\bigcup_{j=1}^{\infty}(A_j\cap E).
$$

We can add the probabilities of the pieces using the original probability function $P$. Divide their sum by $P(E)$, or divide each term by $P(E)$ before adding. Either way,

$$
\tilde P\left(\bigcup_{j=1}^{\infty} A_j\right)
=\frac{\sum_{j=1}^{\infty}P(A_j\cap E)}{P(E)}
=\sum_{j=1}^{\infty}\tilde P(A_j).
$$

That proves the second axiom, countable additivity. Any rule that follows from the axioms now applies to $\tilde P$. For instance, the complement rule and the addition rule for two events become

$$
P(A^c\mid E)=1-P(A\mid E),
$$

$$
P(A\cup B\mid E)=P(A\mid E)+P(B\mid E)-P(A\cap B\mid E).
$$

For the second rule, an outcome in both $A$ and $B$ still gets counted twice in the sum, so we subtract the overlap once. An assumption about a particular model, such as independence, needs a separate check after conditioning.

### Choosing a starting probability

Suppose you're estimating the chance of rain on November 1. Should you count every day in the weather record, just the days in autumn, or only past November firsts? And is a weather station at the airport close enough to describe your neighborhood?

Each choice affects your starting probability. If we can describe the background information as an event $K$, we can write $P(A\mid K)$ for the probability we'd often shorten to $P(A)$. Two people might agree on the arithmetic and start with different priors because they chose different records.

### Bayes' rule and total probability given E · Theorems 2.4.2 and 2.4.3

Suppose you've learned $E$ and now you learn $B$. To find $P(A\mid B,E)$, apply the multiplication rule within $E$ in both orders.

$$
P(A,B\mid E)=P(A\mid B,E)P(B\mid E)=P(B\mid A,E)P(A\mid E).
$$

Assuming $P(A\cap E)$ and $P(B\cap E)$ are positive, divide by $P(B\mid E)$. You get Bayes' rule with the earlier evidence in every term.

$$
P(A\mid B,E)=\frac{P(B\mid A,E)P(A\mid E)}{P(B\mid E)}.
$$

For total probability, take a partition $A_1,\ldots,A_n$ with $P(A_i\cap E)\gt 0$ for each case. Add the separate pieces of $B$ within $E$, then write each piece as a product.

$$
P(B\mid E)=\sum_{i=1}^{n}P(B,A_i\mid E)
=\sum_{i=1}^{n}P(B\mid A_i,E)P(A_i\mid E).
$$

Look at the last factor. Each weight is the chance of a case *after* you learn $E$. If a case has become impossible, leave it out before using the product form.

Take the two cards from [lesson 01](01-conditioning.md). You know the second card is red. What's the chance that the first is a heart? Half of the 26 red cards are hearts and half are diamonds, so each case now gets weight $1/2$.

- If the second card is a heart, 12 of the other 51 cards are hearts.
- If it's a diamond, all 13 hearts are available for the first position.

Averaging with the updated weights gives the same answer as counting pairs.

$$
\frac{12}{51}\cdot\frac12+\frac{13}{51}\cdot\frac12=\frac{12+13}{102}=\frac{25}{102}.
$$

### The fourth flip · Example 2.4.4

Back to your coin. You chose with equal probability between a fair coin and a coin that lands heads with probability $3/4$. Let $F$ mean your coin is fair, $A$ mean the first three flips came up heads and $H$ mean the fourth comes up heads.

[Lesson 02](02-bayes.md) found $P(F\mid A)=8/35$. That leaves $P(F^c\mid A)=27/35$ for the biased coin. Use these two cases to predict the next flip.

$$
P(H\mid A)=P(H\mid F,A)P(F\mid A)+P(H\mid F^c,A)P(F^c\mid A).
$$

For either coin, we assume independent flips once we know which coin it is. That gives $P(H\mid F,A)=1/2$ and $P(H\mid F^c,A)=3/4$.

$$
P(H\mid A)=\frac12\cdot\frac{8}{35}+\frac34\cdot\frac{27}{35}
=\frac{16+81}{140}=\frac{97}{140}\approx 0.693.
$$

Before seeing any flips, you'd give each coin weight $1/2$. Your prediction for heads would be $(1/2)(1/2)+(3/4)(1/2)=5/8$, or 62.5%. After three heads you put more weight on the biased coin, so your prediction rises to about 69.3%. Neither coin's behavior had to change.

If you prefer the shorter notation, define $\tilde P(B)=P(B\mid A)$ for every event $B$. The ordinary law of total probability reads

$$
\tilde P(H)=\tilde P(H\mid F)\tilde P(F)+\tilde P(H\mid F^c)\tilde P(F^c).
$$

For example, $\tilde P(H\mid F)$ means $P(H\mid F,A)$. The mark over $P$ keeps track of the first three heads for us.

### A unanimous vote · Example 2.4.5

The book cites Lisa Zyga's account of a rule in ancient Jewish law. In that account, a unanimous vote to convict led to acquittal. Why might unanimous agreement raise doubts about the process? Consider a model in which a single error can affect every judge.

Let $G$ mean the suspect is guilty, with prior probability $p$. A systemic error $B$ occurs with probability $s$, independently of guilt. For instance, all judges might hear the same flawed presentation of the evidence. Our model assumes that whenever this error occurs, all $n$ judges vote to convict.

Without the error, the judges vote independently once we specify guilt or innocence. Each votes to convict with probability $c$ for a guilty suspect and $w$ for an innocent one. Assume $0\lt p,s\lt 1$ and $0\lt w\lt 1/2\lt c\lt 1$.

#### At least one judge votes to acquit

Let $K$ count votes to convict. Suppose $K=k$ with $k\lt n$. A vote to acquit rules out the systemic error. Because we assumed the error was independent of guilt, ruling it out leaves the prior at $p$.

For a guilty suspect, one particular group of $k$ judges votes to convict and the rest vote to acquit with probability $c^k(1-c)^{n-k}$ given no error. There are $\binom{n}{k}$ ways to choose that group. Multiply by $1-s$ for the chance of no error. For an innocent suspect the same count uses $w$ in place of $c$.

$$
P(K=k\mid G)=(1-s)\binom{n}{k}c^k(1-c)^{n-k},
$$

$$
P(K=k\mid G^c)=(1-s)\binom{n}{k}w^k(1-w)^{n-k}.
$$

The common factor $(1-s)\binom{n}{k}$ cancels in Bayes' rule.

$$
P(G\mid K=k)=\frac{pc^k(1-c)^{n-k}}{pc^k(1-c)^{n-k}+(1-p)w^k(1-w)^{n-k}}.
$$

For instance, take $p=0.5$, $s=0.05$, $c=0.8$ and $w=0.2$. If two of three judges vote to convict, the equal priors cancel too. You get

$$
\frac{0.8^2(0.2)}{0.8^2(0.2)+0.2^2(0.8)}=\frac{0.128}{0.128+0.032}=0.80.
$$

#### All the judges vote to convict

Let $U$ mean every judge votes to convict. Now the shared error could explain the vote. If it occurred, $U$ was certain. If it didn't, all judges had to vote to convict independently within the relevant group. Total probability gives

$$
P(U\mid G)=1\cdot s+c^n(1-s),\qquad
P(U\mid G^c)=1\cdot s+w^n(1-s).
$$

The weights $s$ and $1-s$ are the same in both groups because we assumed the error was independent of guilt. Substitution in Bayes' rule gives

$$
P(G\mid U)=\frac{p[s+(1-s)c^n]}{p[s+(1-s)c^n]+(1-p)[s+(1-s)w^n]}.
$$

Keep the values from the three-judge example. For a unanimous vote of three, the two likelihoods are $0.05+0.95(0.8)^3=0.5364$ and $0.05+0.95(0.2)^3=0.0576$. With equal priors, $0.5364/(0.5364+0.0576)\approx 0.903$.

| Judges, all voting to convict | Probability of guilt in this model |
|---:|---:|
| 1 | 0.77 |
| 3 | 0.90 |
| 5 | 0.88 |
| 10 | 0.75 |
| 20 | 0.55 |

With 20 judges, even a guilty suspect has only a $0.8^{20}\approx 0.012$ chance of a unanimous vote if there's no error. A shared error guarantees one. So a unanimous panel of 20 gives you good reason to suspect an error, which on its own tells you nothing about guilt.

As $n$ grows, both $c^n$ and $w^n$ approach zero. Both likelihoods approach $s$, and the posterior approaches $ps/[ps+(1-p)s]=p$. That's the prior we started with.

### Two observations, three ways to calculate

If you know $B$ and $C$ and want the chance of $A$, you can treat both observations as a single event. This works whenever $P(B,C)\gt 0$.

$$
P(A\mid B,C)=\frac{P(A,B,C)}{P(B,C)}.
$$

If the observations arrive separately, you may already have a posterior from one of them. Use it as your new prior. Starting with $C$ and adding $B$ gives

$$
P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}.
$$

Starting with $B$ and adding $C$ gives

$$
P(A\mid B,C)=\frac{P(C\mid A,B)P(A\mid B)}{P(C\mid B)}.
$$

These Bayes forms also require the events you condition on to have positive probability. Choose the order that uses the numbers you have, and count each observation once.

Suppose the fourth flip was heads. Your previous estimate for the fair coin was $8/35$, and you predicted a head with probability $97/140$. Updating on this one new flip gives

$$
P(F\mid H,A)=\frac{(1/2)(8/35)}{97/140}=\frac{16/140}{97/140}=\frac{16}{97}\approx 0.165.
$$

Or take all four heads together. Start with the original equal priors, which cancel.

$$
P(F\mid H,A)=\frac{(1/2)^4}{(1/2)^4+(3/4)^4}=\frac{16/256}{16/256+81/256}=\frac{16}{97}.
$$

Using the four-flip likelihood with the prior $8/35$ would count the first three heads twice.

### Keeping track of the prior

Write the evidence you've already used next to your starting probability. For instance, $P(F\mid A)=8/35$ says you've already seen three heads. If you predict the next flip with the original equal weights, you've left out those heads. If you multiply by their likelihood again, you've counted them twice.

For any new observation, ask how likely it is given what you know so far. In a vote, that means asking whether one shared error could explain several judges' decisions.

### Check yourself

**1.** Among morning visitors at a gym, 70% use the pool, 50% use the weights and 30% use both. Pick a member at random. Let $E$ mean a morning visit, $A$ use of the pool and $B$ use of the weights. Given $E$, what's the chance of using at least one of the two? What about neither? Can you find $P(A\mid E^c)$?

<details>
<summary>Count visits within the morning group</summary>

The pool and weights counts both include the 30% who use both. Subtract that overlap once.

$$
P(A\cup B\mid E)=0.7+0.5-0.3=0.9.
$$

The remaining morning visitors use neither, so $P(A^c\cap B^c\mid E)=1-0.9=0.1$.

We have no information about members outside the morning group. The 30% who skip the pool in the morning tell us $P(A^c\mid E)$, which doesn't determine $P(A\mid E^c)$.

</details>

**2.** A bag holds a fair four-sided die and a fair six-sided die, both numbered from 1. Pick either with equal probability, roll a 3 and roll the same die again. What's the chance of a 1 or 2 next? Compare that with your prediction before the first roll.

<details>
<summary>Work out which die you're likely to have</summary>

Let $D$ mean you picked the four-sided die and $A$ mean you rolled a 3. The prior probabilities are equal, so they cancel.

$$
P(D\mid A)=\frac{1/4}{1/4+1/6}=\frac{3/12}{5/12}=\frac35.
$$

Given the die, assume the rolls are independent. A 1 or 2 has probability $2/4$ on the four-sided die and $2/6$ on the six-sided die. Weight these by $3/5$ and $2/5$.

$$
\frac12\cdot\frac35+\frac13\cdot\frac25=\frac{9+4}{30}=\frac{13}{30}\approx 0.433.
$$

Before the first roll, the prediction was $(1/2)(1/2)+(1/3)(1/2)=5/12\approx 0.417$. A 3 is more likely on the four-sided die. So is a 1 or 2, which explains the small increase.

</details>

### What changed after the first roll?

In both the coin and die examples, the first results helped you predict the next one. If you knew which coin or die you'd picked, those same results would add nothing. The next lesson looks at this distinction.

[Chapter guide](README.md) · [← Bayes' rule](02-bayes.md) · [Next · Independence →](04-independence.md)
