[Chapter guide](README.md) · [← Extra evidence](03-extra-evidence.md) · **04 of 06** · [Next · First steps →](05-first-step.md)

# When does a second observation help?

Fred gets two emails saying his test was positive. Did the lab run a second test, or did someone forward the first report? You'd probably want to know before counting those emails as two pieces of evidence.

We can work out how much the second report tells Fred by asking what he could predict about it after reading the first.

## 2.5 Independence of events

### A test that works in both directions · Definition 2.5.1

Roll a fair die. Let $A$ mean the result is even and $B$ mean it's at most four. Before you see the result, the even faces are 2, 4 and 6. Then someone tells you the result is at most four. That rules out 5 and 6.

Among the four remaining faces, 2 and 4 are even. You lost one even face and one odd face. The fraction of even faces stayed the same.

$$
P(A)=\frac36=\frac12,\qquad P(A\mid B)=\frac24=\frac12.
$$

We call $A$ and $B$ **independent** when

$$
P(A\cap B)=P(A)P(B).
$$

If $P(B)\gt 0$, divide both sides by $P(B)$ to get $P(A\mid B)=P(A)$. Learning $B$ leaves the chance of $A$ unchanged. You can also start from that conditional statement and multiply by $P(B)$ to get the product formula.

On our die, the overlap has two faces, 2 and 4. Its probability is $2/6$, which agrees with $(3/6)(4/6)$. You can check the reverse direction by looking at just the even faces. Two of those three are at most four. That's the same fraction as four of the original six faces.

The product definition treats $A$ and $B$ alike and still works if one event has probability zero. For instance, if $P(B)=0$, the intersection lies inside $B$ and also has probability zero. Both sides of the product equation are zero, even though $P(A\mid B)$ is undefined.

### Can independent events be disjoint? · Note 2.5.2

On one roll, getting a 2 and getting a 5 are **disjoint** events. They have no outcome in common. If you learn the result was 2, the chance of a 5 falls from $1/6$ to zero. The information settles the other question.

Disjoint events with positive probabilities have a positive product and zero overlap. They can't be independent. For disjoint events to be independent, at least one of them must have probability zero.

This distinction matters when you use the [multiplication rule](02-bayes.md). As long as $P(B)\gt 0$, you can calculate $P(A\cap B)$ as $P(B)P(A\mid B)$. To replace $P(A\mid B)$ by $P(A)$, you need independence.

### What if the clue is false? · Proposition 2.5.3

Go back to the even faces and suppose the result exceeded four. You're left with 5 and 6, still half even. That follows from the independence we just checked.

The part of $A$ outside $B$ is what remains after you remove the intersection. If $A$ and $B$ are independent, you can replace the intersection probability with a product.

$$
P(A\cap B^c)=P(A)-P(A\cap B)=P(A)-P(A)P(B).
$$

Factor out $P(A)$ and use the complement rule.

$$
P(A\cap B^c)=P(A)[1-P(B)]=P(A)P(B^c).
$$

So $A$ and $B^c$ are independent. Switch the roles of the events to get independence of $A^c$ and $B$. Apply the same argument once more to get independence of $A^c$ and $B^c$. In our die example the last pair means “odd” and “above four.” The only overlap is 5, with probability $1/6=(1/2)(1/3)$.

### Pairwise and mutual independence · Definitions 2.5.4 and 2.5.6

Toss a fair coin twice, independently. In Example 2.5.5, we ask three questions about those two tosses.

| Outcome | First toss heads, $A$ | Second toss heads, $B$ | Both tosses agree, $C$ |
|---|---|---|---|
| HH | Yes | Yes | Yes |
| HT | Yes | No | No |
| TH | No | Yes | No |
| TT | No | No | Yes |

Each event occupies two of the four equally likely rows. Each pair overlaps only on HH. In every pair the probability of the overlap is $1/4=(1/2)(1/2)$. This is **pairwise independence**.

Cover the column for the second toss. Knowing that the first toss was heads leaves HH and HT, so the chance of agreement is still half. Knowing the second toss alone gives the same answer. But if you learn that both tosses were heads, you know they agreed.

For **mutual independence** of three events, all three pairs must pass the product test and the triple must pass too. Here the triple fails.

$$
P(A\cap B\cap C)=\frac14,\qquad P(A)P(B)P(C)=\frac12\cdot\frac12\cdot\frac12=\frac18.
$$

Checking just the triple can also mislead you. Suppose $A$ is impossible and $B$ and $C$ both mean heads on the same fair toss. The triple equation reads $0=0$. But $P(B\cap C)=1/2$, while $P(B)P(C)=1/4$.

For $n$ events, choose any set $I$ of at least two distinct indices from 1 through $n$. Mutual independence requires the following equation for every such choice.

$$
P\left(\bigcap_{i\in I}A_i\right)=\prod_{i\in I}P(A_i).
$$

The intersection on the left means all the chosen events happen. The product on the right multiplies their individual probabilities. For four events, check six pairs, four triples and the group of four. For infinitely many events, every finite selection must pass.

A model can assume independent trials from the start. If you're making that assumption, say which trials it applies to. For two tosses of a randomly chosen coin, it matters whether you know which coin you picked.

### Independence within a group · Definition 2.5.7 and Note 2.5.8

Imagine filtering a spreadsheet to show only records that meet a condition $E$. Within those rows, does learning $B$ change the chance of $A$?

For $P(E)\gt 0$, we say $A$ and $B$ are **conditionally independent given $E$** if

$$
P(A\cap B\mid E)=P(A\mid E)P(B\mid E).
$$

If $P(B\mid E)\gt 0$, dividing by it gives $P(A\mid B,E)=P(A\mid E)$. Each probability refers to the same group of records.

In lesson 03 we could add a condition to every term of the law of total probability because the law follows from the probability axioms. Independence is a relationship between particular events in a particular population. That relationship can change when you select a smaller group or combine groups.

### A class with random grades · Example 2.5.9

Let $G$ mean you're in a class where the instructor rewards effort, $W$ mean you work hard and $A$ mean you earn a top grade. In the other kind of class, $G^c$, the instructor assigns grades at random regardless of effort.

Try some illustrative numbers. In the random-grading class, suppose a quarter of the grades are A's. Working hard makes no difference there, so

$$
P(A\mid W,G^c)=P(A\mid G^c)=\frac14.
$$

In the class that rewards effort, suppose half the students work hard. Of those, 80% earn an A, compared with 20% of the rest. Total probability gives the overall A rate.

$$
P(A\mid G)=0.8(0.5)+0.2(0.5)=0.5.
$$

Here $P(A\mid W,G)=0.8$ exceeds the class rate of 0.5. Effort and grades are independent given $G^c$ and dependent given $G$.

The complement rule lets us replace $W$ with $W^c$ *within* the random-grading class. Switching from $G^c$ to $G$ changes the class itself, so we have to check that relationship separately.

### Two tosses of the same unknown coin · Example 2.5.10

Choose a fair coin or a coin with a $3/4$ chance of heads, each with probability $1/2$. Keep the chosen coin for two flips. Let $A_1$ and $A_2$ mean heads on the first and second flips.

Given either coin, we assume the flips are independent. So two heads have probability $(1/2)^2$ for the fair coin and $(3/4)^2$ for the biased coin. If you don't know the coin, each flip on its own has the following **marginal probability**, the chance after averaging over the choice of coin.

$$
P(A_1)=P(A_2)=\frac12\cdot\frac12+\frac12\cdot\frac34=\frac58.
$$

For the chance of two heads, average the two probabilities of HH.

$$
P(A_1,A_2)=\frac12\left(\frac12\right)^2+\frac12\left(\frac34\right)^2
=\frac{4+9}{32}=\frac{13}{32}.
$$

That's $26/64$. Multiplying the marginal probabilities gives $(5/8)^2=25/64$. The difference is small, but it means the two events are dependent before you know the coin.

You can see the effect on your prediction. A head on the first flip raises the chance of a head on the second from $5/8=0.625$ to

$$
P(A_2\mid A_1)=\frac{13/32}{5/8}=\frac{13}{20}=0.65.
$$

The first head makes the biased coin more likely, and you still have that coin for the second flip. Choosing a fresh coin independently for each flip would remove the connection.

### Exactly one phone call · Example 2.5.11

Alice and Bob decide independently whether to call you on Friday. Each can call at most once and nobody else calls. Assume each has a chance strictly between 0 and 1 of calling. You get home and see that you missed exactly one call.

Let $A$ mean Alice called, $B$ mean Bob called and $E$ mean there was exactly one call. Bob could have been the caller, so $P(B\mid E)\gt 0$. Then you see Alice's name on the screen. Now $P(B\mid A,E)=0$.

For example, if each friend calls with probability $1/2$, all four possibilities have probability $1/4$. You can rule out the days when both called and the days when neither called. Within the two remaining possibilities, Bob's chance of calling was $1/2$ until you saw Alice's name. Selecting Fridays with exactly one call made the two events dependent.

### Why is the baby crying? · Example 2.5.12

In a simplified model a baby cries if she's hungry, tired or both, and only in those cases. Let $H$ mean hunger, $T$ tiredness and $C$ crying. Assume hunger and tiredness occur independently, with probabilities $h$ and $t$ strictly between 0 and 1.

First find the probability $c$ of crying. Add the chances of the two causes and subtract the chance of both.

$$
c=P(C)=P(H\cup T)=h+t-ht.
$$

Whenever $H$ occurs, $C$ occurs too, so $H\cap C=H$. The same argument holds for $T$ and for $H\cap T$. Divide each probability by $c$ to get

$$
P(H\mid C)=\frac{h}{c},\qquad P(T\mid C)=\frac{t}{c},\qquad P(H,T\mid C)=\frac{ht}{c}.
$$

Take the lab's example with $h=t=1/2$. The baby cries with probability $1/2+1/2-1/4=3/4$. Given that she's crying, three equally likely possibilities remain.

| Possible cause | Hungry? | Tired? |
|---|---|---|
| Hunger alone | Yes | No |
| Tiredness alone | No | Yes |
| Both | Yes | Yes |

Two of the three involve hunger and two involve tiredness. Just one involves both. The joint probability $1/3$ differs from the product $(2/3)(2/3)=4/9$.

In general, multiplying the conditional probabilities gives $ht/c^2$, which exceeds $ht/c$ because $0\lt c\lt 1$. You can also see the dependence from the story. Once you hear the baby cry, ruling out hunger makes tiredness certain under this model.

## 2.6 Coherency of Bayes’ rule

### A week of reports

Suppose you receive a report every evening and update your probabilities each time. A colleague starts with the same information, waits until Friday and uses all five reports at once. If you both use the same model and account for the same evidence, you'll agree on Friday. The book calls this property **coherency**.

To update one report at a time, you need the chance of seeing today's report given what you learned on earlier days. That detail makes a big difference for Fred's two emails.

### Fred's second positive result · Example 2.6.1

In the fictional conditionitis example, let $D$ mean Fred has the disease and $T_1,T_2$ mean his first and second tests are positive. His prior probability of disease is 1%. Each test comes back positive for 95% of people with conditionitis and 5% of those without it.

First suppose the lab ran two tests. Assume the results are independent within the group with conditionitis and also within the group without it. That second assumption matters because two false positives are possible.

Fred's prior odds are $0.01/0.99=1/99$. A positive result is $0.95/0.05=19$ times as likely with conditionitis as without it. After the first test, his odds are $19/99$, so his probability is $19/(19+99)=19/118$, about 16.10%.

#### Using both results at once

Within each group we can multiply the two positive rates. The chance of two positives is $0.95^2$ with the disease and $0.05^2$ without it. Applying Bayes' rule in odds form gives

$$
\frac{P(D\mid T_1,T_2)}{P(D^c\mid T_1,T_2)}
=\frac{1}{99}\cdot\frac{0.95^2}{0.05^2}
=\frac{1}{99}\cdot 19^2=\frac{361}{99}.
$$

#### Using one result at a time

Start with the odds after the first test. The new multiplier compares the chances of the second positive given the first.

$$
\frac{P(D\mid T_1,T_2)}{P(D^c\mid T_1,T_2)}
=\frac{19}{99}\cdot\frac{P(T_2\mid D,T_1)}{P(T_2\mid D^c,T_1)}.
$$

Here we use conditional independence. The first result leaves the second positive rate at 0.95 in one group and 0.05 in the other. So the new multiplier is again 19 and the odds become $(19/99)(19)=361/99$.

Both calculations give odds greater than 1. Convert to a probability by dividing the favorable weight by the total.

$$
P(D\mid T_1,T_2)=\frac{361}{361+99}=\frac{361}{460}\approx 0.7848.
$$

Keeping $19/118$ as a fraction until the end avoids carrying a rounding error from the first update into the second.

### What if Tuesday's email is a copy?

Once you know Monday's result was positive, an exact copy must be positive too. That holds in either group. The second likelihood ratio is $1/1$, so the odds stay at $19/99$ and the probability stays at $19/118$.

You can also account for uncertainty about the source of the email. Suppose there's a 50% chance the lab copied the report and a 50% chance it ran a fresh independent test. Assume the lab makes that choice independently of Fred's condition and first result. Given the first positive, total probability gives

$$
P(T_2\mid D,T_1)=0.5(1)+0.5(0.95)=0.975,
$$

$$
P(T_2\mid D^c,T_1)=0.5(1)+0.5(0.05)=0.525.
$$

The multiplier is $0.975/0.525=13/7$. The odds become $(19/99)(13/7)=247/693$, giving a probability of $247/940\approx 0.263$. You get some new information, though much less than you'd get from a confirmed second test.

Coherency holds in all three versions. For either hypothesis $H$ about Fred's condition, the chain rule gives

$$
P(T_1,T_2\mid H)=P(T_1\mid H)P(T_2\mid H,T_1).
$$

Write that equation once with $H=D$ and once with $H=D^c$. Dividing the two products gives the first likelihood ratio times the second, exactly the two multipliers you use on successive days. Independence only simplifies the second factor when the model supports it.

### Check yourself

**1.** Roll two fair dice independently. You learn their sum is seven. Does knowing the first face now help you predict the second?

<details>
<summary>List the possible partners</summary>

The possible pairs are $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$ and $(6,1)$. Each is equally likely given the sum. The second die shows 5 in one of the six pairs.

Once you learn the first die shows 2, only $(2,5)$ remains. The chance of a 5 on the second die goes from $1/6$ to 1. As with the one phone call, imposing a condition made the two outcomes dependent.

</details>

**2.** Fred's first test is positive. A fresh second test comes back negative. Assuming conditional independence in both groups, what are the final odds of conditionitis?

<details>
<summary>Find the likelihood ratio for a negative result</summary>

The chance of a negative is $1-0.95=0.05$ with conditionitis and $1-0.05=0.95$ without it. The likelihood ratio is $0.05/0.95=1/19$.

$$
\frac{19}{99}\cdot\frac{1}{19}=\frac{1}{99}.
$$

Fred's probability returns to $1/(1+99)=0.01$, or 1%. The two multipliers cancel because of the particular test rates and the assumption of conditional independence.

</details>

[Chapter guide](README.md) · [← Extra evidence](03-extra-evidence.md) · [Next · First steps →](05-first-step.md)
