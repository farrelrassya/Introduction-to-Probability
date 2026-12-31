[Chapter guide](README.md) · [← Overcounting](03-overcounting.md) · **04 of 05** · [Next · Probability beyond counting →](05-probability.md)

# 1.5 Story proofs

A club has seven members. You need a committee of three. You count 35 committees. A friend counts 105 possibilities. Who is right?

Ask each of you to **write down one finished result**. You might write “Ana, Bo, Cal.” Your friend might write “Ana, Bo, Cal, with Bo as captain.” Those are different tasks. Once you agree on what has to appear on the page, different ways of making that same page must give the same count.

A **story proof** gives a mathematical expression a concrete meaning and counts the objects it describes in two ways. It proves an identity when each method reaches every possible object exactly once, or corrects for any repeated counting. Trying a small example helps you find the story. Explaining why it works for arbitrary sizes is the proof.

## Choosing the complement · Example 1.5.1

Suppose your club lists the three people who will be at a meeting. Another organizer lists the four who will stay home. If you have the membership list, either message is enough to reconstruct the other.

There's no ambiguity. Given a team, cross every name on it off the membership list. The uncrossed names form its **complement**. If you cross those names off a fresh copy of the list instead, you recover exactly the original team.

The count is $\binom{7}{3}=35$. Leaving four people out gives $\binom{7}{4}=35$ as well.

This pairing works for any club size. Let $n$ be the membership and $k$ the number selected, with $0\le k\le n$. Choosing the people who are in gives the same number of possibilities as choosing the people who are out.

$$
\binom{n}{k}=\binom{n}{n-k}.
$$

Each side counts subsets. On the right we record the $n-k$ names absent from the selection. As an extreme case, choosing nobody leaves everybody out. There's exactly one way to make either of those lists.

## The team captain · Example 1.5.2

Go back to the page that includes a captain. Keep the team unordered, but mark one name with a star. Ana with a star and Bo without one is a different result from Bo with the star on the same team.

**Captain first.** In the example club, the star can go to any of seven people. Choose two more people from the six remaining. There are $\binom{6}{2}=6\cdot5/2=15$ choices for each captain. This gives $7\cdot15=105$ completed pages.

**Team first.** There are $\binom{7}{3}=(7\cdot6\cdot5)/(3\cdot2\cdot1)=35$ teams. Each has three possible captains. This gives $35\cdot3=105$ pages as well.

For a team of size $k$ from $n$ members, the argument gives

$$
n\binom{n-1}{k-1}=k\binom{n}{k},\qquad 1\le k\le n.
$$

On the left you remove the captain from the pool and fill the remaining seats. On the right you first choose the whole team and then select the captain from that team. Requiring a nonempty team matters here. There's nobody to mark on an empty list.

**A useful diagnostic.** If you multiplied the team count by $n$, you would allow a captain who never made the team. Asking what a single outcome looks like exposes the extra cases immediately.

## Vandermonde’s identity · Example 1.5.3

A student organization has juniors and seniors. You need one committee. You could ignore the year labels and choose from the whole membership. Or you could sort the committees by the number of juniors.

Try a new example with four juniors and five seniors. We want three members. If the committee has exactly one junior, choose one of the four juniors. Then choose two of the five seniors. Each junior can join any of those senior pairs, so multiply within this case.

| Juniors on the committee | Seniors needed | Ways to form the committee |
|---:|---:|---:|
| 0 | 3 | $\binom{4}{0}\binom{5}{3}=1\cdot10=10$ |
| 1 | 2 | $\binom{4}{1}\binom{5}{2}=4\cdot10=40$ |
| 2 | 1 | $\binom{4}{2}\binom{5}{1}=6\cdot5=30$ |
| 3 | 0 | $\binom{4}{3}\binom{5}{0}=4\cdot1=4$ |

No committee can occupy two different rows. Each has some definite number of juniors, so the rows also cover every possibility. That lets us **add across the rows**.

$$
10+40+30+4=84=\binom{9}{3}.
$$

Now replace the group sizes with $m$ juniors and $n$ seniors. We need a committee of size $k$. Write $j$ for how many of its members are juniors. A choice of those juniors leaves exactly $k-j$ places for seniors. Counting all committees by these cases gives **Vandermonde’s identity**.

$$
\binom{m+n}{k}=\sum_{j=0}^{k}\binom{m}{j}\binom{n}{k-j}.
$$

The large sigma means to add one product for each allowed value of $j$. A binomial coefficient is zero when you ask for more people than the group contains. That rule makes the formula work even when some rows are impossible.

If you know only the total size and want the number of committees, the left side is quicker. If the problem requires at least one member from each year, the right side gives you a way to leave out the two single-year cases. The next time a sum of products looks intimidating, see whether each term counts one row of a table.

## Partnerships · Example 1.5.4

Imagine six students looking for lab partners. Everyone needs exactly one partner. The result is a set of pairs. Switching the names within a pair changes nothing. Reading the pairs in a different order also changes nothing.

**Line up and divide.** Arrange everyone in a line and put neighbors into pairs, working from the left. A particular partnership list can be read in $3!$ orders. Each of its three pairs can also be read forwards or backwards. For every final list, the same set of reorderings produces different lines.

$$
\frac{6!}{2^3\cdot3!}=\frac{720}{48}=15.
$$

**Give the first available student a partner.** Number the students. The smallest unused number has five possible partners. Cross both names off. The smallest remaining number has three possible partners. The last pair is forced. Multiplying gives $5\cdot3\cdot1=15$.

Why insist on the smallest unused number? We need one fixed rule for who chooses next. If we could begin with any remaining person, several sequences of decisions would give us the same set of pairs.

For $2n$ distinct people and $n$ partnerships, the two methods yield

$$
\frac{(2n)!}{2^n n!}=(2n-1)(2n-3)\cdots 3\cdot1.
$$

The power of two removes the swaps inside pairs. The factorial removes the choices for the order of the pairs. On the right we lose two available people after each decision. If you had labeled workstations and needed to assign each pair to one, the order of the pairs would take on meaning. You would keep the workstation assignments.

## Check yourself

Eight students are forming pairs. How many partnership lists can they make? How many remain if Ana and Bo must work together?

<details>
<summary>Compare two ways of using the same story</summary>

With everyone free, the first student has seven choices. Each choice leaves the six-person problem, with 15 solutions. So there are $7\cdot15=105$ lists.

If Ana and Bo must be partners, set their pair aside before counting. The six other students have 15 possibilities. In a uniformly chosen partnership list, the chance that Ana gets Bo is $15/105=1/7$. That agrees with the fact that Ana has seven possible partners and no reason to favor any of them.

</details>

A story proof tells you how many outcomes there are. It doesn't tell you how often a particular outcome will occur. To answer that, we need a rule for assigning probability to each event.

[Chapter guide](README.md) · [← Overcounting](03-overcounting.md) · [Next · Probability beyond counting →](05-probability.md)
