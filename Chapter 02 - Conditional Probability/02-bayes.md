[Chapter guide](README.md) · [← Conditioning](01-conditioning.md) · **02 of 06** · [Next · Extra evidence →](03-extra-evidence.md)

# Turning a conditional probability around

A lab can tell you how often its test comes back positive for people who have a disease. A patient with a positive result asks a different question. “How likely is it that I have the disease?” The two questions put the same events on opposite sides of the bar.

This lesson builds a bridge between them. You'll multiply along a path, add up separate cases and then turn the bar around.

## 2.3 Bayes’ rule and the law of total probability

### Multiply along a path · Theorems 2.3.1 and 2.3.2

Take the definition of $P(A\mid B)$ and multiply both sides by $P(B)$. Then do the same with $P(B\mid A)$ and $P(A)$. For events with positive probabilities, you get two ways to write the same overlap.

$$
P(A\cap B)=P(B)P(A\mid B)=P(A)P(B\mid A)
$$

This may look circular, because we defined $P(A\mid B)$ by using $P(A\cap B)$. The formula earns its keep when the story hands you a conditional probability directly. Think of the [two cards](01-conditioning.md) again. The first card is a heart with probability $1/4$. After that, 25 of the remaining 51 cards are red. Multiply to find the chance of a heart followed by a red card.

$$
\frac{1}{4}\cdot\frac{25}{51}=\frac{25}{204}
$$

A longer path works the same way. The chance that the first three cards are all aces is $\frac{4}{52}\cdot\frac{3}{51}\cdot\frac{2}{50}=\frac{1}{5525}$. Each factor assumes that everything before it has already happened. For $n$ events, the pattern is

$$
P(A_1,\ldots,A_n)=P(A_1)P(A_2\mid A_1)P(A_3\mid A_1,A_2)\cdots P(A_n\mid A_1,\ldots,A_{n-1}).
$$

We need $P(A_1,\ldots,A_{n-1})\gt 0$, so that nothing impossible sits behind a bar. To see why the product works, write out three events as fractions.

$$
P(A_1)\cdot\frac{P(A_1,A_2)}{P(A_1)}\cdot\frac{P(A_1,A_2,A_3)}{P(A_1,A_2)}=P(A_1,A_2,A_3)
$$

Each numerator cancels the next denominator, and only the last one survives.

You can also name the events in another order. Three events can be ordered in six ways, and $n$ events in $n!$ ways. Every order gives the same product, as long as each condition has positive probability. The work can differ a lot. Look for an order in which each factor follows from the story.

### Turn the bar around · Theorem 2.3.3

The two products above are equal. Divide them by $P(B)$, and you have **Bayes' rule**.

$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}
$$

Try it on the cards, with $A$ for a heart first and $B$ for a red card second. The direction we could read off the deck was $P(B\mid A)=25/51$. Bayes' rule turns it into $\frac{(25/51)(1/4)}{1/2}=\frac{25}{102}$, the answer we found in lesson 01.

Look at what the rule asks for. Knowing $P(B\mid A)$ isn't enough. You also need the prior $P(A)$, and you need $P(B)$, which says how common the evidence is overall. That last number is often the hard one to find.

### The same rule with odds · Definition 2.3.4 and Theorem 2.3.5

The **odds** of an event compare it with its complement.

$$
\text{odds}(A)=\frac{P(A)}{P(A^c)}
$$

For example, if $P(A)=2/3$, the odds are $\frac{2/3}{1/3}=2$. People say “2 to 1 in favor of A.” Some would call this “1 to 2 against,” so check which one is meant. To go back, let $o$ be the odds and $p$ the probability. From $o=p/(1-p)$ you get $p=o/(1+o)$.

Write Bayes' rule once for $A$ and once for $A^c$, then divide the first by the second. Both have $P(B)$ in the denominator, so it cancels.

$$
\frac{P(A\mid B)}{P(A^c\mid B)}=\frac{P(B\mid A)}{P(B\mid A^c)}\cdot\frac{P(A)}{P(A^c)}
$$

The last factor holds the prior odds, and the left side is the posterior odds. The factor between them is the **likelihood ratio**. It tells you how many times as likely the evidence is when $A$ is true as when it's false. A ratio above 1 raises the odds. A ratio below 1 lowers them. All the denominators have to be positive.

### Add up the cases · Theorem 2.3.6

Suppose you can cut the sample space $S$ into events $A_1,\ldots,A_n$ that don't overlap and together cover everything. Such a list is called a **partition**. Every outcome belongs to exactly one of its events.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.3.png" width="1034" alt="A rectangle cut into six vertical slices labeled A1 to A6. A gray region B crosses all six slices."></p>

<p align="center"><em>Each slice holds its own piece of the gray region.</em></p>

The rectangle is the sample space, cut into six slices (figure 2.3). The slices can have different probabilities. The drawing shows how they fit together, so use the model to get their weights. The gray region is $B$. Each slice contains one piece of it, $B\cap A_i$. The pieces don't overlap, and together they rebuild all of $B$. So their probabilities add up.

$$
P(B)=P(B\cap A_1)+P(B\cap A_2)+\cdots+P(B\cap A_n)
$$

Now write each piece as a product. We need $P(A_i)\gt 0$ for every case. The result is the **law of total probability**, or LOTP.

$$
P(B)=\sum_{i=1}^{n}P(B\mid A_i)P(A_i)
$$

The sign $\sum$ tells you to add the terms for $i=1$ up to $i=n$. You can read the formula as a weighted average. Each case brings its own probability of $B$, and likely cases count for more. An average can't fall outside the range of the numbers that go into it. That gives you a quick check on your answer.

How should you cut the space? Ask what you wish you knew. If the problem would be easy once you knew which coin you're holding, use the coins as your cases. A poor choice leaves you with several problems that are each as hard as the one you started with.

### Which coin is it? · Example 2.3.7

You have a fair coin and a biased coin that lands heads with probability $3/4$. They look the same. You pick one at random. Three flips give you three heads. How likely is it that you picked the fair coin?

Let $F$ be the event that you picked the fair coin and $A$ the event of three heads. We want $P(F\mid A)$. The other direction is easier, because once you know the coin, the flips are independent and you can multiply.

- For the fair coin, $P(A\mid F)=(1/2)^3=1/8$.
- For the biased coin, $P(A\mid F^c)=(3/4)^3=27/64$.

Each coin was picked with probability $1/2$. LOTP gives the overall chance of three heads.

$$
P(A)=\frac{1}{8}\cdot\frac{1}{2}+\frac{27}{64}\cdot\frac{1}{2}=\frac{35}{128}
$$

This is about 0.27. It lies halfway between the two coins' own chances, because both coins carry the same weight.

Then Bayes' rule turns the bar around.

$$
P(F\mid A)=\frac{\frac{1}{8}\cdot\frac{1}{2}}{35/128}=\frac{8}{35}\approx 0.23
$$

You started at one half. Three heads fit the biased coin better, so the fair coin has lost ground. It isn't out of the race, because a fair coin does this one time in eight.

**Don't mix up before and after (note 2.3.8).** You saw three heads, so it's tempting to put $P(A)=1$ in the denominator. In Bayes' rule, though, $P(A)$ is a prior probability. It's the chance of three heads before you flip, and we found $35/128$. After the flips, what equals 1 is $P(A\mid A)$.

We can check the answer without first computing the overall evidence probability by using odds. For the coins, the prior odds of “fair” are 1. The likelihood ratio is $\frac{1/8}{27/64}=\frac{8}{27}$, so the posterior odds are $8/27$ as well. Convert back, and $\frac{8/27}{1+8/27}=\frac{8}{35}$. This time you never had to find $P(A)$.

### A positive test · Example 2.3.9

Fred takes a test for conditionitis, an invented disease that affects 1% of the population. The result is positive. The test is said to be “95% accurate.” That phrase could mean many things, so let's spell it out. Write $D$ for “Fred has the disease” and $T$ for “the test is positive.”

- The **sensitivity** is $P(T\mid D)=0.95$. Among people with the disease, 95% test positive.
- The **specificity** is $P(T^c\mid D^c)=0.95$. Among healthy people, 95% test negative.

A healthy person therefore gets a false alarm with probability 0.05. We also treat Fred as a random member of the population, so $P(D)=0.01$. If Fred came from a group with a different prevalence, we'd use that group's rate as the prior.

Use Bayes' rule, with LOTP in the denominator.

$$
P(D\mid T)=\frac{0.95\cdot 0.01}{0.95\cdot 0.01+0.05\cdot 0.99}=\frac{0.0095}{0.0590}\approx 0.16
$$

After a positive result from a good test, the chance of disease is only about 16%. Many people expect something close to 95%. Counting people instead of multiplying decimals shows where the surprise comes from.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.4.png" width="1050" alt="Tree that splits 10000 people into 100 diseased and 9900 healthy, then splits each group by a positive or negative test."></p>

<p align="center"><em>Follow the two branches marked “test +” and compare how many people arrive.</em></p>

Start with 10,000 people at the top (figure 2.4). We expect 100 of them to have the disease. Of those, 95 test positive and 5 are missed. On the healthy side there are 9,900 people. Five percent of them get a false alarm, which is 495 people. The remaining 9,405 test negative, as they should. The circles aren't drawn to scale.

Fred tested positive, so Fred is in one of the two “test +” circles. Together they hold $95+495=590$ people, and only 95 of them are ill. The fraction $95/590$ is about 0.16 again.

The healthy group is so much larger that even its small error rate produces more false positives than there are true positives. The odds say the same thing. The prior odds are 1 to 99. The likelihood ratio is $0.95/0.05=19$, which is strong evidence. The posterior odds are 19 to 99, still well below even.

This doesn't make the test useless. It moved Fred from 1% to 16%. A negative result would tell you a lot as well. The negative group contains 9,405 healthy people and the 5 who were missed. Someone in that group has the disease with probability $5/9410$, or about 0.05%.

### The six-fingered man · Example 2.3.10

A crime took place in a country with $n$ men, and exactly one of them did it. At first, each is equally likely to be guilty. Then a witness says that the culprit's right hand has six fingers. An innocent man has such a hand with probability $p_0$. For the culprit the probability is $p_1$, which is larger than $p_0$. It may be less than 1, because witnesses make mistakes. A man named Rugen turns out to have a six-fingered right hand.

**How likely is it that Rugen did it?** Write $R$ for “Rugen is guilty” and $M$ for “Rugen has six fingers.” The prior is $P(R)=1/n$, which leaves $(n-1)/n$ for everyone else. If he's guilty, $M$ has probability $p_1$. If he's innocent, it has probability $p_0$.

$$
P(R\mid M)=\frac{p_1\cdot\frac{1}{n}}{p_1\cdot\frac{1}{n}+p_0\cdot\frac{n-1}{n}}
$$

Multiply the top and the bottom by $n/p_1$ and write $a=p_0/p_1$.

$$
P(R\mid M)=\frac{1}{1+a(n-1)}
$$

**What if every other man is checked, and none has six fingers?** Call this new evidence $N$. We'll start again from the prior and treat $M$ and $N$ as one piece of evidence. We assume that once we know who the culprit is, each man's hand is independent of the others. Find the probability of all the evidence in both cases.

- If Rugen is guilty, he has six fingers and the $n-1$ innocent men don't. This has probability $p_1(1-p_0)^{n-1}$.
- If someone else is guilty, Rugen is innocent and has six fingers, the culprit doesn't, and neither do the other $n-2$ men. This has probability $p_0(1-p_1)(1-p_0)^{n-2}$.

Divide the second by the first. Most of the factors cancel, and $\frac{p_0(1-p_1)}{p_1(1-p_0)}$ remains. With $b=(1-p_1)/(1-p_0)$, this is $ab$. It plays the role that $a$ played before. The priors haven't changed, so the same steps give

$$
P(R\mid M,N)=\frac{1}{1+ab(n-1)}.
$$

Try some made-up numbers. Use the lab's $n=101$ suspects. Set $p_0=0.01$ and $p_1=0.8$. Then $a=1/80$, so the first answer is $1/(1+100/80)=4/9$. That makes sense, since we'd expect about one of the 100 innocent men to have six fingers too. Next, $b=20/99$. The second answer is $1/(1+25/99)=99/124$, or about 0.80. A rival explanation now has to account for the culprit lacking the trait. In general $b\lt 1$, because $p_0\lt p_1$, so the second answer is at least as large as the first. If $p_1=1$, then $b=0$ and Rugen is certainly guilty. The culprit must have six fingers, and no other man does.

### Common traps

- **Leaving out the prior.** Strong evidence for a rare event can still leave it unlikely.
- **Putting 1 in the denominator.** $P(B)$ is the chance of the evidence before you saw it.
- **Using cases that overlap or leave a gap.** LOTP needs every outcome in exactly one case.
- **Adding the conditional probabilities without weights.** Multiply each one by the probability of its case first.

### Check yourself

**1.** Three print shops make all the posters for a festival. Shop A makes half, shop B makes 30% and shop C makes 20%. The share of smudged posters is 1% at A and 2% at B. At C it's 5%. You pick a poster at random, and it's smudged. How likely is it that it came from shop C?

<details>
<summary>Split by shop, then turn it around</summary>

The shops form a partition, because every poster comes from exactly one of them. Use the shop's letter for the event that the poster came from there, and let $M$ mean that it's smudged. LOTP gives $P(M)=0.01\cdot 0.5+0.02\cdot 0.3+0.05\cdot 0.2=0.021$.

This lies between 0.01 and 0.05, as a weighted average should.

Bayes' rule gives $P(C\mid M)=\frac{0.05\cdot 0.2}{0.021}=\frac{10}{21}\approx 0.48$.

Shop C makes a fifth of the posters and nearly half of the smudged ones.

</details>

**2.** One in five of the houseplants in an office is overwatered. An overwatered plant has yellow leaves with probability 0.6. For the other plants, the probability is 0.1. You choose a plant at random. Use odds to find the chance that it's overwatered if its leaves are yellow. Then find the chance if they aren't.

<details>
<summary>Update the odds twice, once for each clue</summary>

The prior odds are $\frac{0.2}{0.8}=\frac{1}{4}$.

Yellow leaves have a likelihood ratio of $\frac{0.6}{0.1}=6$. The posterior odds are $6\cdot\frac{1}{4}=1.5$, and the probability is $\frac{1.5}{2.5}=0.6$.

Without yellow leaves, use the complements. The likelihood ratio is $\frac{0.4}{0.9}=\frac{4}{9}$. The posterior odds are $\frac{4}{9}\cdot\frac{1}{4}=\frac{1}{9}$, and the probability is $\frac{1/9}{10/9}=0.1$.

Start again from the prior odds for the second question. The two clues describe two different situations, so you don't apply one after the other.

</details>

### Summary

Multiply along a path to find the probability of an overlap. Add over a partition to find an overall probability. Bayes' rule uses both to turn the bar around, and the odds form shows how the prior and the evidence share the work.

So far we've updated on one clue at a time. Next, you'll see what happens when you already know something before the new clue arrives.

[Chapter guide](README.md) · [← Conditioning](01-conditioning.md) · [Next · Extra evidence →](03-extra-evidence.md)
