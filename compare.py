def apply_twice(func, x): # High-order function that applies func twice
    return func(func(x))

def add_one(n):
    return n + 1

result = apply_twice(add_one, 5)
print(result)


# Also Higher order function example with currying
def make_multiplier(n):
    def multiplier(x):
        return x * n
    return multiplier

times3 = make_multiplier(3)(5) # Currying example
print(times3, "curried") 

times3_1 = make_multiplier(3)
print(times3_1(5), "without currying")
