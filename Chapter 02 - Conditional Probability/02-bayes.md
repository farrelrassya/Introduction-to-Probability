[Chapter guide](README.md) · [← Conditioning](01-conditioning.md) · **02 of 06** · [Next · Extra evidence →](03-extra-evidence.md)

# Bayes' rule and the chance of seeing the evidence

A library knows that two out of three film loans came back late. Of all the overdue loans, what fraction were films?

You'd need to know how often people borrowed films in the first place. A library that lends a thousand books for every film could have plenty of overdue books even if readers return most of them on time.

## 2.3 Bayes’ rule and the law of total probability

### The multiplication rule · Theorems 2.3.1 and 2.3.2

In [lesson 01](01-conditioning.md) we divided the chance of two events happening together by the chance of the evidence. Multiply both sides of that definition by $P(B)$ to recover the probability of the intersection.

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}
\quad\Longrightarrow\quad
P(A\cap B)=P(B)P(A\mid B).
$$

We need $P(B)\gt 0$ to condition on $B$. If $P(A)\gt 0$ too, we can start with either event.

$$
P(B)P(A\mid B)=P(A\cap B)=P(A)P(B\mid A).
$$

For example, deal two cards without replacement. The chance of a heart first is $1/4$. Once you have a heart, 25 of the 51 remaining cards are red. Multiply to get the chance of a heart followed by a red card.

$$
\frac14\cdot\frac{25}{51}=\frac{25}{204}.
$$

For three aces in a row, you start with four aces in a deck of 52. After one ace, three remain among 51 cards. After two, you have two chances among 50 cards.

$$
P(\text{three aces})=\frac{4}{52}\cdot\frac{3}{51}\cdot\frac{2}{50}=\frac{24}{132600}=\frac{1}{5525}.
$$

Notice how the last factor uses both earlier results. In general, write a comma for “and.” The **chain rule** for $n$ events is

$$
P(A_1,\ldots,A_n)=P(A_1)P(A_2\mid A_1)\cdots P(A_n\mid A_1,\ldots,A_{n-1}).
$$

For this order we need $P(A_1,\ldots,A_{n-1})\gt 0$. That ensures each group of events we condition on has positive probability. To see why the rule works, replace the conditional probabilities for three events with their definitions.

$$
P(A_1)\cdot\frac{P(A_1,A_2)}{P(A_1)}\cdot\frac{P(A_1,A_2,A_3)}{P(A_1,A_2)}=P(A_1,A_2,A_3).
$$

The first factor cancels the first denominator. The numerator $P(A_1,A_2)$ then cancels the next denominator. You can keep going this way for any number of events.

Three events have six possible orders, and $n$ events have $n!$. Any order with valid denominators gives the same joint probability. Choose the order that makes the individual factors easiest to find.

### Recovering the other conditional probability · Theorem 2.3.3

We just wrote $P(A\cap B)$ in two ways. Divide $P(B)P(A\mid B)=P(A)P(B\mid A)$ by $P(B)$ to get **Bayes' rule**.

$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}.
$$

Here $P(A)$ is your prior. The **likelihood** $P(B\mid A)$ tells you how likely the evidence would be if $A$ were true. Their product gives the chance of both events. Dividing by $P(B)$ tells you what share of all occurrences of $B$ also have $A$.

Back at the library, let $F$ mean a film loan and $L$ a late return. Of 400 loans, 90 were films and 120 came back late. The library knows $P(L\mid F)=2/3$. Now we can answer the opening question.

$$
P(F\mid L)=\frac{P(L\mid F)P(F)}{P(L)}=\frac{(2/3)(90/400)}{120/400}=\frac{60}{120}=\frac12.
$$

For the two cards, take $A$ to mean a heart first and $B$ to mean a red card second. The chance of a red card in the second position is $1/2$. Using the product we found earlier,

$$
P(A\mid B)=\frac{(25/51)(1/4)}{1/2}=\frac{25}{102}.
$$

In both examples we knew the overall probability of the evidence. We'll soon see how to find it when the problem only gives rates for separate groups.

### Odds and the likelihood ratio · Definition 2.3.4 and Theorem 2.3.5

**Odds in favor** compare the chance of an event with the chance of its complement. If $P(A)=p\lt 1$, the odds are

$$
o=\frac{P(A)}{P(A^c)}=\frac{p}{1-p}.
$$

A probability of $2/3$ means odds of $(2/3)/(1/3)=2$, or 2 to 1 in favor. The odds against are 1 to 2. To turn odds back into a probability, multiply by $1-p$ and collect the terms containing $p$.

$$
o(1-p)=p \quad\Longrightarrow\quad o=(1+o)p \quad\Longrightarrow\quad p=\frac{o}{1+o}.
$$

Now use Bayes' rule for $A$ and for $A^c$. Divide the first answer by the second. Both contain the same divisor $P(B)$, which cancels.

$$
\frac{P(A\mid B)}{P(A^c\mid B)}
=\frac{P(B\mid A)P(A)}{P(B\mid A^c)P(A^c)}
=\frac{P(B\mid A)}{P(B\mid A^c)}\cdot\frac{P(A)}{P(A^c)}.
$$

The left side gives the posterior odds. On the right, multiply the prior odds by the **likelihood ratio** $P(B\mid A)/P(B\mid A^c)$. This form assumes $0\lt P(A)\lt 1$ and $P(B\mid A^c)\gt 0$, so the denominators are positive.

If the evidence is three times as likely under $A$ as under $A^c$, multiply the odds by 3. A ratio below 1 lowers the odds, and a ratio of 1 leaves them unchanged.

### The law of total probability · Theorem 2.3.6

A **partition** divides the sample space $S$ into cases $A_1,\ldots,A_n$. Every outcome belongs to exactly one case. For instance, a parcel in our delivery example travels with one of two couriers, never both.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.3.png" width="1034" alt="Six vertical slices labeled A1 through A6 divide a rectangle. The gray region B crosses all six. Each slice contains a different piece of B."></p>

<p align="center"><em>Add the gray pieces once each to get the probability of B.</em></p>

The rectangle (figure 2.3) shows six cases. The gray part inside slice $A_i$ is $B\cap A_i$. Together the gray pieces cover $B$, and none overlap. The addition rule gives

$$
P(B)=P(B\cap A_1)+P(B\cap A_2)+\cdots+P(B\cap A_n).
$$

If each $P(A_i)\gt 0$, write the chance of each piece as $P(B\mid A_i)P(A_i)$. This gives the **law of total probability** (LOTP).

$$
P(B)=\sum_{i=1}^n P(B\mid A_i)P(A_i).
$$

The symbol $\sum$ tells you to add the terms from $i=1$ through $i=n$. The case probabilities add to 1, so you're taking a weighted average of the rates within the cases.

For deliveries, let $B$ mean the parcel arrives on time. The couriers carry 80% and 20% of the parcels. Their on-time rates are 90% and 70%.

$$
P(B)=0.90(0.80)+0.70(0.20)=0.72+0.14=0.86.
$$

The answer falls between the two rates and closer to the busier courier's rate. An answer outside that range would be a reason to check the weights.

When you need a partition, ask what you wish you knew. If knowing which coin you're holding would make the next calculation easy, try a case for each coin.

### Three heads from an unknown coin · Example 2.3.7

Two coins look alike. One is fair. The other lands heads with probability $3/4$. Pick either coin with probability $1/2$, keep it and flip it three times. You see three heads. How likely is it that you chose the fair coin?

Let $F$ mean you chose the fair coin and $A$ mean you saw three heads. Assume the flips are independent once you know which coin you have. You can then multiply the chances for the three flips within each case.

| Coin | Chance of choosing it | Chance of three heads with it | Chance of choosing it and seeing three heads |
|---|---:|---:|---:|
| Fair | $1/2$ | $(1/2)^3=1/8$ | $8/128$ |
| Biased | $1/2$ | $(3/4)^3=27/64$ | $27/128$ |

Add the last column to find the probability of seeing three heads with either coin.

$$
P(A)=\frac18\cdot\frac12+\frac{27}{64}\cdot\frac12=\frac{35}{128}\approx 0.273.
$$

The coins had equal chances of selection, so this value lies halfway between their two rates. Of the $35/128$ probability we just counted, $8/128$ comes from the fair coin.

$$
P(F\mid A)=\frac{P(A\mid F)P(F)}{P(A)}=\frac{8/128}{35/128}=\frac{8}{35}\approx 0.229.
$$

The chance that you have the fair coin fell from half to about 23%. Even a fair coin produces three heads in one out of eight sets of three flips, on average.

**Which probability equals 1?** In Note 2.3.8, the timing matters. After seeing the flips you know you got three heads, so $P(A\mid A)=1$. The denominator in Bayes' rule asks how likely that sequence was *before* you flipped. That's $35/128$.

You can also use odds. You're equally likely to choose either coin, so the prior odds in favor of the fair coin are 1 to 1. The likelihood ratio is $(1/8)/(27/64)=8/27$. Your posterior odds are 8 to 27, which gives probability $8/(8+27)=8/35$. This calculation skips $P(A)$ altogether.

### Fred's positive test · Example 2.3.9

Fred tests positive for conditionitis, a fictional disease. Suppose 1% of the population has it and we know nothing else about Fred that would change that rate. The test is described as “95% accurate.” To use that description we need to know which groups the percentage refers to.

Let $D$ mean Fred has conditionitis and $T$ mean he tests positive. In this example the test has two rates of 95%.

- Its **sensitivity** is $P(T\mid D)=0.95$. Of people with conditionitis, 95% test positive.
- Its **specificity** is $P(T^c\mid D^c)=0.95$. Of people without conditionitis, 95% test negative. The other 5% get a false positive.

Try counting people first.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.4.png" width="1050" alt="Of 10,000 people, 100 have the disease and 9,900 don't. The positive branches contain 95 true positives and 495 false positives. The negative branches contain 5 false negatives and 9,405 true negatives."></p>

<p align="center"><em>Fred tested positive, so either of the two branches marked “test +” could describe him.</em></p>

In a group of 10,000 people (figure 2.4), we'd expect 100 to have the disease. Of those, 95 test positive and five test negative. Among the 9,900 without it, $0.05(9900)=495$ test positive and the other 9,405 test negative. Use the numbers in the circles to compare groups. The sizes of the circles aren't to scale.

The two positive branches contain $95+495=590$ people. Only 95 have the disease. That makes Fred's chance $95/590$, about 16.1%. Even a 5% error rate yields a lot of positive results in a group of 9,900.

To see the same calculation in Bayes' rule, first use total probability to account for both ways Fred could test positive.

$$
P(T)=0.95(0.01)+0.05(0.99)=0.0095+0.0495=0.059.
$$

$$
P(D\mid T)=\frac{0.95(0.01)}{0.059}=\frac{95}{590}=\frac{19}{118}\approx 0.161.
$$

The prior odds were 1 to 99. A positive result is $0.95/0.05=19$ times as likely with the disease as without it. The posterior odds are 19 to 99. A positive result raised the probability from 1% to about 16%, even though most people with positive results in this model don't have conditionitis.

If Fred had tested negative, we'd look at the other two branches. Of $5+9405=9410$ negative results, five come from people with conditionitis. That gives $P(D\mid T^c)=5/9410$, about 0.053%. For a group with a different prevalence, you'd start both calculations with that group's prior.

### The six-fingered man · Example 2.3.10

A witness reports that the person who committed a crime has six fingers on his right hand. In this puzzle exactly one of $n$ men committed the crime, with $n\ge 2$. The report gives no names, and before checking anyone's hands we give each man the same chance $1/n$ of being the culprit.

Given the report, let $p_1$ be the probability that the culprit has the trait and $p_0$ the probability that an innocent man has it. Assume $0\le p_0\lt p_1\le 1$. The witness might be mistaken, so $p_1$ could be less than 1.

#### Rugen matches the description

Take one particular man, Rugen. Let $R$ mean he committed the crime and $M$ mean his right hand has six fingers. You check his hand and find a match. How likely is $R$?

A match can come from the culprit, with weight $p_1(1/n)$, or from an innocent man, with weight $p_0((n-1)/n)$. Bayes' rule gives

$$
P(R\mid M)=\frac{p_1/n}{p_1/n+p_0(n-1)/n}=\frac{p_1}{p_1+p_0(n-1)}.
$$

Divide both parts by $p_1$ and write $a=p_0/p_1$.

$$
P(R\mid M)=\frac{1}{1+a(n-1)}.
$$

Try $n=101$ as in the lab, with illustrative values $p_0=0.01$ and $p_1=0.8$. Then $a=1/80$, so $P(R\mid M)=1/(1+100/80)=4/9$. With 100 innocent men, you'd expect one of them on average to match too.

#### Nobody else matches

Now you check all the other hands. Let $N$ mean none of the other men has six fingers on his right hand. Assume that once you know who committed the crime, the men's traits are independent.

If Rugen is guilty, the observation requires a match from him and no match from any of the $n-1$ innocent men. That gives

$$
P(M,N\mid R)=p_1(1-p_0)^{n-1}.
$$

If someone else did it, Rugen matches as an innocent man. The culprit and the remaining $n-2$ innocent men all lack the trait. Any other culprit gives the same probability.

$$
P(M,N\mid R^c)=p_0(1-p_1)(1-p_0)^{n-2}.
$$

Divide the second expression by the first. Cancel $n-2$ factors of $1-p_0$ and call the remaining second factor $b$.

$$
\frac{P(M,N\mid R^c)}{P(M,N\mid R)}
=\frac{p_0}{p_1}\frac{1-p_1}{1-p_0}=ab,\qquad b=\frac{1-p_1}{1-p_0}.
$$

For all the evidence together, the ratio $ab$ takes the place of $a$ in the first calculation. The prior is still $1/n$ because we're using both observations at once.

$$
P(R\mid M,N)=\frac{1}{1+ab(n-1)}.
$$

With our numbers $b=0.20/0.99=20/99$. The answer rises to $1/(1+25/99)=99/124\approx 0.798$. If someone else did it, the witness must have been wrong about that man's hand. Since $b\lt 1$, seeing no other matches can only raise the probability or leave it unchanged. If $p_1=1$, the culprit must match, and Rugen is the only match.

### Checking the denominator

For a quick check on a Bayes calculation, name every way you could have seen the evidence. In Fred's example, a positive test could be a true positive or a false positive. Adding $0.95+0.05$ would give 1, even though we expect only 590 positives in 10,000 tests. The two percentages refer to groups of very different sizes.

Weight each rate by the size of its group before adding. The result should lie between the smallest and largest rates. If the groups overlap, or if some people fit neither group, fix the partition first.

### Check yourself

**1.** Three shops print the posters for a festival. Shop A prints 50%, B prints 30% and C prints 20%. At A, 1% of the posters have a smudge. The rates at B and C are 2% and 5%. You pick a poster at random and see a smudge. What's the chance that C printed it?

<details>
<summary>Count the smudged posters by shop</summary>

Imagine 1,000 posters. A prints 500 and smudges five. B prints 300 and smudges six. C prints 200 and smudges ten. Each poster comes from exactly one shop, so we can add the three counts.

Let $M$ mean a smudge. The overall rate is

$$
P(M)=0.01(0.5)+0.02(0.3)+0.05(0.2)=0.021.
$$

That's between 1% and 5%, as a weighted average should be. C printed ten of the 21 smudged posters.

$$
P(C\mid M)=\frac{0.05(0.2)}{0.021}=\frac{10}{21}\approx 0.476.
$$

</details>

**2.** One in five office plants gets too much water. Among overwatered plants, 60% have yellow leaves. Among the other plants, 10% do. Pick a plant at random. Use odds to find the chance it gets too much water if you see yellow leaves. What would you conclude if you saw no yellow leaves?

<details>
<summary>Start each calculation with the same prior odds</summary>

The prior odds of overwatering are $0.2/0.8=1/4$.

For yellow leaves, the likelihood ratio is $0.6/0.1=6$. Multiplying gives odds of $6/4$, so the probability is $6/(6+4)=0.6$.

For leaves without yellowing, the likelihood ratio is $(1-0.6)/(1-0.1)=4/9$. The posterior odds are $(4/9)(1/4)=1/9$. That gives a probability of $1/(1+9)=0.1$.

These are two possible observations on the same plant. You'd see one or the other, so each calculation begins at $1/4$.

</details>

### From the coin to the next flip

We've used the first three heads to work out which coin you probably picked. In the next lesson we'll use that answer to predict the fourth flip.

[Chapter guide](README.md) · [← Conditioning](01-conditioning.md) · [Next · Extra evidence →](03-extra-evidence.md)
