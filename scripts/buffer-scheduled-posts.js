const { BUFFER_GRAPHQL_URL } = require("./posting-thread-core");

async function bufferGraphql({ apiKey, query, variables = {} }) {
  const response = await fetch(BUFFER_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({ query, variables })
  });
  const body = await response.json();
  if (!response.ok) throw new Error(`Buffer API HTTP ${response.status}.`);
  if (body.errors?.length) throw new Error(`Buffer GraphQL error: ${body.errors[0].message}`);
  return body.data;
}

async function listScheduledPosts({ apiKey, channelId, start, end }) {
  const accountData = await bufferGraphql({
    apiKey,
    query: `query { account { organizations { id name } } }`
  });
  const organizations = accountData.account.organizations || [];
  const scheduled = [];

  for (const organization of organizations) {
    let after = null;
    do {
      const data = await bufferGraphql({
        apiKey,
        query: `
          query ScheduledPosts($input: PostsInput!, $first: Int!, $after: String) {
            posts(input: $input, first: $first, after: $after) {
              edges {
                node {
                  id status dueAt text channelId
                  assets { id mimeType source status type }
                }
              }
              pageInfo { endCursor hasNextPage }
            }
          }
        `,
        variables: {
          input: {
            organizationId: organization.id,
            filter: {
              channelIds: [channelId],
              status: ["scheduled"],
              dueAt: { start, end }
            },
            sort: [{ field: "dueAt", direction: "asc" }]
          },
          first: 100,
          after
        }
      });
      scheduled.push(...data.posts.edges.map((edge) => edge.node));
      after = data.posts.pageInfo.hasNextPage ? data.posts.pageInfo.endCursor : null;
    } while (after);
  }

  return scheduled;
}

module.exports = { bufferGraphql, listScheduledPosts };
