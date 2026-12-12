// Values are GraphQL variables. User text is never interpolated into a query.
const relatedFields = "number headRefName headRefOid headRepository { id }";
const detailFields =
  relatedFields +
  " " +
  [
    "id title state isDraft author { login } updatedAt",
    "repository { id nameWithOwner } baseRefName baseRefOid changedFiles",
    "commits(last: 1) { nodes { commit { statusCheckRollup { state } } } }",
  ].join("\n");

const fields =
  detailFields +
  " reviewThreads(first:50) { totalCount pageInfo { hasNextPage } nodes { isResolved } }";
export const viewer = "viewer { id login }";
export const search =
  "query ReviewList($q: String!) { " +
  viewer +
  " search(query: $q, type: ISSUE, first: 25) { nodes { ... on PullRequest { " +
  fields +
  " } } } }";
export const pinned =
  "query ReviewPins($pins: [ID!]!) { " +
  viewer +
  " nodes(ids: $pins) { ... on PullRequest { " +
  fields +
  " } } }";

export const query =
  "query ReviewPanel($owner: String!, $name: String!, $number: Int!) { " +
  viewer +
  " repository(owner: $owner, name: $name) { id nameWithOwner viewerPermission " +
  " pullRequests(first: 100, states: [OPEN], orderBy: {field: UPDATED_AT, direction: DESC}) { nodes { " +
  relatedFields +
  " } } " +
  " pullRequest(number:$number) { " +
  detailFields +
  [
    " labels(first:100) { pageInfo { hasNextPage } nodes { id name } }",
    " commits(last:1) { nodes { commit { statusCheckRollup {",
    "   contexts(first:50) { pageInfo { hasNextPage } nodes {",
    "     ... on CheckRun { name status conclusion } ... on StatusContext { context state }",
    "   } }",
    " } } } }",
    " reviewThreads(first:50) { totalCount pageInfo { hasNextPage } nodes {",
    "   id path line startLine diffSide isResolved isOutdated",
    "   comments(first:20) { pageInfo { hasNextPage } nodes { id author { login } body commit { oid } diffHunk } }",
    " } }",
    " } } }",
  ].join("\n");
