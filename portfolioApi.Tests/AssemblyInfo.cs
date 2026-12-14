using Xunit;

//zorgt dat de testen niet tegelijkertijd worden uitgevoerd
[assembly: CollectionBehavior(DisableTestParallelization = true)]