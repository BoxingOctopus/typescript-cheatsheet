// @title Promise.allKeyed
// @note Await several things by name instead of by position. It's in `--lib esnext`, so check your runtime has it.
declare function getUser(): Promise<{ name: string }>;
declare function getPosts(): Promise<string[]>;

const page = await Promise.allKeyed({
  user: getUser(),
  posts: getPosts()
});
page.posts;
//   ^?
