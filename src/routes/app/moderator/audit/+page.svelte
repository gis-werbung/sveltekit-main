<script lang="ts">
	import type { PageData } from "./$types";

	let { data }: { data: PageData } = $props();
</script>

<h1>Audit log</h1>

{#if data.logs.length === 0}
	<p>hi es gibt noch kein audit log :3</p>
{:else}
	<ul>
		{#each data.logs as log}
			<li>
				<pre>{log.description ?? "keine desc"}</pre>
			</li>
		{/each}
	</ul>
{/if}